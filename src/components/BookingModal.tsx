import React, { useState, useEffect } from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { Service, Professional, Appointment } from '../types';
import { db } from '../lib/database/db';
import { BUSINESS_CONFIG } from '../config/business';
import { X, Calendar, Clock, Scissors, User, CreditCard, CheckCircle2, ChevronRight, ChevronLeft, ShieldCheck, Tag, Sparkles, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialServiceId?: string;
  initialProfessionalId?: string;
  onAppointmentCreated: (apt: Appointment) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  lang,
  initialServiceId,
  initialProfessionalId,
  onAppointmentCreated
}) => {
  const t = TRANSLATIONS[lang];
  const services = db.getServices().filter(s => s.active);
  const professionals = db.getProfessionals().filter(p => p.active);

  // Form State
  const [step, setStep] = useState<number>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [selectedProfessionalId, setSelectedProfessionalId] = useState<string>('any');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [customerNotes, setCustomerNotes] = useState<string>('');
  const [paymentChoice, setPaymentChoice] = useState<'deposit' | 'in_store'>('deposit');
  const [couponCode, setCouponCode] = useState<string>('');
  const [couponDiscount, setCouponDiscount] = useState<number>(0);
  const [couponMsg, setCouponMsg] = useState<{ text: string; isError: boolean } | null>(null);

  // Final booked result
  const [createdAppointment, setCreatedAppointment] = useState<Appointment | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      if (initialServiceId) {
        setSelectedServiceId(initialServiceId);
        setStep(2);
      } else {
        setSelectedServiceId(services[0]?.id || '');
        setStep(1);
      }
      if (initialProfessionalId) {
        setSelectedProfessionalId(initialProfessionalId);
      }

      // Default date to tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setSelectedDate(tomorrow.toISOString().split('T')[0]);
    }
  }, [isOpen, initialServiceId, initialProfessionalId]);

  if (!isOpen) return null;

  const currentService = services.find(s => s.id === selectedServiceId) || services[0];
  const currentProf = professionals.find(p => p.id === selectedProfessionalId);

  // Calculate slots
  const availableSlots = selectedDate ? db.getAvailableSlots(selectedDate, selectedServiceId, selectedProfessionalId) : [];

  const morningSlots = availableSlots.filter(s => s.period === 'morning');
  const afternoonSlots = availableSlots.filter(s => s.period === 'afternoon');
  const eveningSlots = availableSlots.filter(s => s.period === 'evening');

  // Pricing calculations
  const originalPrice = currentService ? currentService.price : 35;
  const finalPrice = Math.max(0, originalPrice - couponDiscount);
  const depositDue = paymentChoice === 'deposit' ? Math.min(10, finalPrice) : 0;
  const balanceDue = finalPrice - depositDue;

  const handleApplyCoupon = () => {
    if (!couponCode) return;
    const result = db.validateCoupon(couponCode, originalPrice, 'services');
    if (result.valid) {
      setCouponDiscount(result.discount);
      setCouponMsg({ text: result.message, isError: false });
    } else {
      setCouponDiscount(0);
      setCouponMsg({ text: result.message, isError: true });
    }
  };

  const handleConfirmBooking = async () => {
    if (!customerName || !customerPhone || !selectedDate || !selectedTime) return;

    setIsSubmitting(true);

    try {
      // Determine assigned professional
      let assignedProfId = selectedProfessionalId;
      let assignedProfName = currentProf?.name || 'Gustavo';

      if (selectedProfessionalId === 'any') {
        const slot = availableSlots.find(s => s.time === selectedTime && s.available);
        if (slot && slot.professional_id) {
          assignedProfId = slot.professional_id;
          assignedProfName = professionals.find(p => p.id === slot.professional_id)?.name || 'Gustavo';
        } else {
          assignedProfId = 'prof-1';
          assignedProfName = 'Gustavo';
        }
      }

      const startISO = `${selectedDate}T${selectedTime}:00`;
      const duration = currentService?.duration || 45;
      const endMins = (parseInt(selectedTime.split(':')[0]) * 60) + parseInt(selectedTime.split(':')[1]) + duration;
      const endH = Math.floor(endMins / 60);
      const endM = endMins % 60;
      const endISO = `${selectedDate}T${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}:00`;

      const newApt = db.createAppointment({
        customer_id: 'cust-direct',
        customer_name: customerName,
        customer_phone: customerPhone,
        customer_email: customerEmail || 'client@unidex.com',
        professional_id: assignedProfId,
        professional_name: assignedProfName,
        service_id: currentService.id,
        service_name: currentService.name,
        start_time: startISO,
        end_time: endISO,
        status: 'confirmed',
        payment_status: paymentChoice === 'deposit' ? 'deposit_paid' : 'pending',
        deposit_amount: depositDue,
        total_amount: finalPrice,
        notes: customerNotes,
        created_via: 'web'
      });

      setCreatedAppointment(newApt);
      onAppointmentCreated(newApt);
      setStep(6);

      // Trigger celebration confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#ffffff', '#b9942a']
      });
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0f0f0f] border border-[#262626] rounded-3xl shadow-2xl overflow-hidden my-auto animate-fadeIn">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#1f1f1f] flex items-center justify-between bg-[#141414]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center text-black font-bold">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {t.booking.title}
              </h3>
              <p className="text-[11px] text-neutral-400">
                El o Ella Estetica Unidex · 4705 Walmsley Blvd
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#1e1e1e] hover:bg-[#2a2a2a] text-neutral-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Stepper (Steps 1 to 5) */}
        {step <= 5 && (
          <div className="px-6 pt-4 pb-2 bg-[#121212] border-b border-[#1a1a1a]">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2">
              <span className={step >= 1 ? 'text-gold-400' : ''}>1. {t.booking.step1.split('. ')[1]}</span>
              <span className={step >= 2 ? 'text-gold-400' : ''}>2. {t.booking.step2.split('. ')[1]}</span>
              <span className={step >= 3 ? 'text-gold-400' : ''}>3. {t.booking.step3.split('. ')[1]}</span>
              <span className={step >= 4 ? 'text-gold-400' : ''}>4. {t.booking.step4.split('. ')[1]}</span>
              <span className={step >= 5 ? 'text-gold-400' : ''}>5. {t.booking.step5.split('. ')[1]}</span>
            </div>
            <div className="h-1.5 w-full bg-[#202020] rounded-full overflow-hidden flex">
              <div
                className="h-full gold-gradient transition-all duration-300"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 max-h-[72vh] overflow-y-auto">
          
          {/* STEP 1: SELECT SERVICE */}
          {step === 1 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-2">
                {t.booking.select_service}
              </h4>
              <div className="grid gap-3">
                {services.map(s => (
                  <div
                    key={s.id}
                    onClick={() => setSelectedServiceId(s.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      selectedServiceId === s.id
                        ? 'bg-[#1e1c14] border-gold-400 text-white'
                        : 'bg-[#141414] border-[#242424] hover:border-[#383838] text-neutral-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img src={s.image} alt={s.name} className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <p className="font-bold text-sm text-white">
                          {lang === 'es' ? s.name_es : s.name}
                        </p>
                        <p className="text-xs text-neutral-400 flex items-center gap-2 mt-0.5">
                          <span>${s.price}</span>
                          <span>•</span>
                          <span>{s.duration} {t.services.duration}</span>
                        </p>
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedServiceId === s.id ? 'border-gold-400 bg-gold-400 text-black' : 'border-neutral-600'}`}>
                      {selectedServiceId === s.id && <CheckCircle2 className="w-4 h-4" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: SELECT PROFESSIONAL */}
          {step === 2 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-2">
                {t.booking.select_professional}
              </h4>
              <div className="grid gap-3">
                
                {/* Any Professional Option */}
                <div
                  onClick={() => setSelectedProfessionalId('any')}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                    selectedProfessionalId === 'any'
                      ? 'bg-[#1e1c14] border-gold-400 text-white'
                      : 'bg-[#141414] border-[#242424] hover:border-[#383838] text-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gold-400/10 border border-gold-400/30 flex items-center justify-center text-gold-400 font-bold">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-white">{t.booking.any_professional}</p>
                      <p className="text-xs text-neutral-400">{lang === 'es' ? 'Mayor disponibilidad horaria' : 'Earliest available opening'}</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedProfessionalId === 'any' ? 'border-gold-400 bg-gold-400 text-black' : 'border-neutral-600'}`}>
                    {selectedProfessionalId === 'any' && <CheckCircle2 className="w-4 h-4" />}
                  </div>
                </div>

                {/* Specific Staff */}
                {professionals.map(p => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedProfessionalId(p.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      selectedProfessionalId === p.id
                        ? 'bg-[#1e1c14] border-gold-400 text-white'
                        : 'bg-[#141414] border-[#242424] hover:border-[#383838] text-neutral-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img src={p.photo} alt={p.name} className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <p className="font-bold text-sm text-white">{p.name}</p>
                        <p className="text-xs text-neutral-400">{lang === 'es' ? p.title_es : p.title} • {p.rating} ★</p>
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedProfessionalId === p.id ? 'border-gold-400 bg-gold-400 text-black' : 'border-neutral-600'}`}>
                      {selectedProfessionalId === p.id && <CheckCircle2 className="w-4 h-4" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: DATE & REAL-TIME TIME SLOTS */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gold-400 mb-2">
                  {t.booking.select_date}
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={e => { setSelectedDate(e.target.value); setSelectedTime(''); }}
                  className="w-full bg-[#141414] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm focus:border-gold-400 focus:outline-none"
                />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
                  {t.booking.available_slots} <span className="text-white">{selectedDate}</span>
                </p>

                {availableSlots.filter(s => s.available).length === 0 ? (
                  <div className="p-6 bg-[#161616] border border-[#242424] rounded-2xl text-center text-neutral-400 text-sm">
                    <p>{t.booking.no_slots}</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Morning */}
                    {morningSlots.length > 0 && (
                      <div>
                        <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block mb-2">
                          🌅 {t.booking.morning}
                        </span>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {morningSlots.map(slot => (
                            <button
                              key={slot.time}
                              disabled={!slot.available}
                              onClick={() => setSelectedTime(slot.time)}
                              className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                                !slot.available
                                  ? 'bg-[#141414] text-neutral-600 border border-[#1f1f1f] cursor-not-allowed line-through'
                                  : selectedTime === slot.time
                                  ? 'bg-gold-400 text-black font-extrabold shadow-md'
                                  : 'bg-[#181818] hover:bg-[#222222] text-neutral-200 border border-[#282828] hover:border-gold-400/50'
                              }`}
                            >
                              {slot.time}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Afternoon */}
                    {afternoonSlots.length > 0 && (
                      <div>
                        <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block mb-2">
                          ☀️ {t.booking.afternoon}
                        </span>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {afternoonSlots.map(slot => (
                            <button
                              key={slot.time}
                              disabled={!slot.available}
                              onClick={() => setSelectedTime(slot.time)}
                              className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                                !slot.available
                                  ? 'bg-[#141414] text-neutral-600 border border-[#1f1f1f] cursor-not-allowed line-through'
                                  : selectedTime === slot.time
                                  ? 'bg-gold-400 text-black font-extrabold shadow-md'
                                  : 'bg-[#181818] hover:bg-[#222222] text-neutral-200 border border-[#282828] hover:border-gold-400/50'
                              }`}
                            >
                              {slot.time}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Evening */}
                    {eveningSlots.length > 0 && (
                      <div>
                        <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block mb-2">
                          🌙 {t.booking.evening}
                        </span>
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                          {eveningSlots.map(slot => (
                            <button
                              key={slot.time}
                              disabled={!slot.available}
                              onClick={() => setSelectedTime(slot.time)}
                              className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                                !slot.available
                                  ? 'bg-[#141414] text-neutral-600 border border-[#1f1f1f] cursor-not-allowed line-through'
                                  : selectedTime === slot.time
                                  ? 'bg-gold-400 text-black font-extrabold shadow-md'
                                  : 'bg-[#181818] hover:bg-[#222222] text-neutral-200 border border-[#282828] hover:border-gold-400/50'
                              }`}
                            >
                              {slot.time}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: CUSTOMER DETAILS */}
          {step === 4 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-2">
                {t.booking.step4}
              </h4>
              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase mb-1.5">
                  {t.booking.your_name} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Carlos Mendoza"
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  className="w-full bg-[#141414] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm focus:border-gold-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase mb-1.5">
                  {t.booking.your_phone} *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="(804) 555-0199"
                  value={customerPhone}
                  onChange={e => setCustomerPhone(e.target.value)}
                  className="w-full bg-[#141414] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm focus:border-gold-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase mb-1.5">
                  {t.booking.your_email}
                </label>
                <input
                  type="email"
                  placeholder="carlos@example.com"
                  value={customerEmail}
                  onChange={e => setCustomerEmail(e.target.value)}
                  className="w-full bg-[#141414] border border-[#2a2a2a] rounded-xl px-4 py-3 text-white text-sm focus:border-gold-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase mb-1.5">
                  {t.booking.notes_placeholder}
                </label>
                <textarea
                  rows={2}
                  placeholder={lang === 'es' ? 'Ej: fade bajo a navaja, barba cuadrada...' : 'e.g. low skin fade, sharp mustache line...'}
                  value={customerNotes}
                  onChange={e => setCustomerNotes(e.target.value)}
                  className="w-full bg-[#141414] border border-[#2a2a2a] rounded-xl px-4 py-2.5 text-white text-sm focus:border-gold-400 focus:outline-none resize-none"
                />
              </div>
            </div>
          )}

          {/* STEP 5: DEPOSIT & SUMMARY */}
          {step === 5 && (
            <div className="space-y-5">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-2">
                {t.booking.step5}
              </h4>

              {/* Summary Card */}
              <div className="p-4 bg-[#151515] border border-[#262626] rounded-2xl space-y-2.5 text-xs text-neutral-300">
                <div className="flex justify-between font-bold text-sm text-white pb-2 border-b border-[#222]">
                  <span>{lang === 'es' ? currentService.name_es : currentService.name}</span>
                  <span>${originalPrice}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>{lang === 'es' ? 'Profesional' : 'Specialist'}:</span>
                  <span className="text-white font-medium">{selectedProfessionalId === 'any' ? 'First Available Master' : currentProf?.name}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>{lang === 'es' ? 'Fecha y Hora' : 'Date & Time'}:</span>
                  <span className="text-white font-medium">{selectedDate} @ {selectedTime}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>{lang === 'es' ? 'Descuento Cupón' : 'Coupon Discount'}:</span>
                    <span>-${couponDiscount.toFixed(2)}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-[#222] flex justify-between font-extrabold text-sm text-white">
                  <span>{t.booking.total_price}:</span>
                  <span className="text-gold-400 text-base">${finalPrice.toFixed(2)}</span>
                </div>
              </div>

              {/* Coupon Applicator */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="WELCOME5 or RICHMOND10"
                  value={couponCode}
                  onChange={e => setCouponCode(e.target.value.toUpperCase())}
                  className="flex-1 bg-[#141414] border border-[#2a2a2a] rounded-xl px-3.5 py-2.5 text-white text-xs uppercase tracking-wider focus:border-gold-400 focus:outline-none"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="px-4 py-2.5 bg-[#202020] hover:bg-[#2a2a2a] text-neutral-200 font-bold text-xs rounded-xl border border-[#333] transition"
                >
                  {t.booking.apply_coupon}
                </button>
              </div>
              {couponMsg && (
                <p className={`text-xs ${couponMsg.isError ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {couponMsg.text}
                </p>
              )}

              {/* Payment choice */}
              <div className="space-y-2.5 pt-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400">
                  {lang === 'es' ? 'Método de Depósito / Confirmación' : 'Deposit & Reservation Method'}
                </label>
                
                <div
                  onClick={() => setPaymentChoice('deposit')}
                  className={`p-3.5 rounded-xl border cursor-pointer transition flex items-center justify-between ${
                    paymentChoice === 'deposit' ? 'bg-[#1f1a10] border-gold-400' : 'bg-[#141414] border-[#242424]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-gold-400" />
                    <div>
                      <p className="text-xs font-bold text-white">{t.booking.pay_deposit_now}</p>
                      <p className="text-[11px] text-neutral-400">{t.booking.deposit_notice}</p>
                    </div>
                  </div>
                  <span className="text-xs font-black text-gold-400">${depositDue}</span>
                </div>

                <div
                  onClick={() => setPaymentChoice('in_store')}
                  className={`p-3.5 rounded-xl border cursor-pointer transition flex items-center justify-between ${
                    paymentChoice === 'in_store' ? 'bg-[#1f1a10] border-gold-400' : 'bg-[#141414] border-[#242424]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <div>
                      <p className="text-xs font-bold text-white">{t.booking.pay_in_store}</p>
                      <p className="text-[11px] text-neutral-400">{lang === 'es' ? 'Paga en efectivo, tarjeta o Zelle al llegar' : 'Pay via Cash, Card or Zelle upon arrival'}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-neutral-300">${finalPrice}</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: CONFIRMATION SUCCESS */}
          {step === 6 && createdAppointment && (
            <div className="text-center py-6 space-y-5 animate-fadeIn">
              <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center mx-auto text-black shadow-xl shadow-gold-400/20">
                <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white font-serif">
                  {t.booking.confirmed_title}
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  {t.booking.confirmed_msg}
                </p>
              </div>

              {/* Confirmation Details Card */}
              <div className="p-5 bg-[#141414] border border-gold-400/30 rounded-2xl text-left space-y-2.5 text-xs">
                <div className="flex justify-between text-neutral-400">
                  <span>{lang === 'es' ? 'ID de Cita' : 'Appointment ID'}:</span>
                  <span className="text-gold-400 font-mono font-bold">#{createdAppointment.id}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>{lang === 'es' ? 'Cliente' : 'Customer'}:</span>
                  <span className="text-white font-semibold">{createdAppointment.customer_name} ({createdAppointment.customer_phone})</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>{lang === 'es' ? 'Servicio' : 'Service'}:</span>
                  <span className="text-white font-semibold">{createdAppointment.service_name}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>{lang === 'es' ? 'Profesional' : 'Specialist'}:</span>
                  <span className="text-white font-semibold">{createdAppointment.professional_name}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>{lang === 'es' ? 'Horario' : 'Date & Time'}:</span>
                  <span className="text-white font-semibold">{createdAppointment.start_time.split('T')[0]} @ {createdAppointment.start_time.split('T')[1].substring(0, 5)}</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>{lang === 'es' ? 'Ubicación' : 'Location'}:</span>
                  <span className="text-white font-semibold">4705 Walmsley Blvd, Richmond VA</span>
                </div>
              </div>

              {/* Quick Calendar & WhatsApp Links */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('Haircut Appointment at El o Ella Estetica Unidex')}&dates=${createdAppointment.start_time.replace(/[-:]/g, '').split('.')[0]}Z/${createdAppointment.end_time.replace(/[-:]/g, '').split('.')[0]}Z&location=${encodeURIComponent('4705 Walmsley Blvd, Richmond, VA 23234')}&details=${encodeURIComponent('Master service: ' + createdAppointment.service_name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-[#1e1e1e] hover:bg-[#2a2a2a] text-neutral-200 font-bold text-xs border border-[#333] transition flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-gold-400" />
                  <span>{t.booking.add_to_calendar}</span>
                </a>

                <a
                  href={`https://wa.me/18044405800?text=${encodeURIComponent(`Hello Gustavo! My appointment #${createdAppointment.id} for ${createdAppointment.service_name} on ${createdAppointment.start_time.split('T')[0]} is confirmed.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] font-bold text-xs border border-[#25D366]/40 transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.booking.whatsapp_reminder}</span>
                </a>
              </div>

              <button
                onClick={onClose}
                className="w-full py-3.5 gold-gradient text-black font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg hover:opacity-95 transition mt-2"
              >
                {lang === 'es' ? 'Listo / Cerrar' : 'Done / Close'}
              </button>
            </div>
          )}

        </div>

        {/* Footer Controls (Steps 1 to 5) */}
        {step <= 5 && (
          <div className="px-6 py-4 bg-[#141414] border-t border-[#1f1f1f] flex items-center justify-between">
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="px-4 py-2.5 rounded-xl bg-[#1c1c1c] text-neutral-300 hover:text-white text-xs font-bold flex items-center gap-1.5 transition"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{lang === 'es' ? 'Atrás' : 'Back'}</span>
              </button>
            ) : <div />}

            {step < 5 ? (
              <button
                disabled={
                  (step === 1 && !selectedServiceId) ||
                  (step === 3 && (!selectedDate || !selectedTime)) ||
                  (step === 4 && (!customerName || !customerPhone))
                }
                onClick={() => setStep(step + 1)}
                className="px-6 py-2.5 rounded-xl gold-gradient text-black text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-95 transition"
              >
                <span>{lang === 'es' ? 'Siguiente' : 'Next'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                disabled={isSubmitting}
                onClick={handleConfirmBooking}
                className="px-8 py-3 rounded-xl gold-gradient text-black text-xs font-black uppercase tracking-wider flex items-center gap-2 hover:opacity-95 shadow-xl shadow-gold-400/20 transition"
              >
                {isSubmitting ? (
                  <span>{lang === 'es' ? 'Confirmando...' : 'Securing slot...'}</span>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{lang === 'es' ? 'Confirmar Cita' : 'Confirm Appointment'}</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
