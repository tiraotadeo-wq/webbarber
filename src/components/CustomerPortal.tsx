import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { Appointment } from '../types';
import { db } from '../lib/database/db';
import { BUSINESS_CONFIG } from '../config/business';
import { User, Calendar, Clock, Award, Gift, Sparkles, RefreshCw, X, CheckCircle, ChevronRight, Phone, MessageCircle } from 'lucide-react';

interface CustomerPortalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onOpenBooking: (serviceId?: string, profId?: string) => void;
}

export const CustomerPortal: React.FC<CustomerPortalProps> = ({
  isOpen,
  onClose,
  lang,
  onOpenBooking
}) => {
  const [activeTab, setActiveTab] = useState<'appointments' | 'loyalty' | 'profile'>('appointments');
  const t = TRANSLATIONS[lang];

  if (!isOpen) return null;

  const appointments = db.getAppointments();
  const upcomingApts = appointments.filter(a => a.status === 'confirmed' || a.status === 'pending');
  const pastApts = appointments.filter(a => a.status === 'completed' || a.status === 'cancelled');

  const customerPoints = 320;
  const referralCode = 'UNIDEX-VIP77';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-[#0f0f0f] border border-[#242424] rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[85vh] max-h-[750px]">
        
        {/* Header */}
        <div className="p-5 bg-[#141414] border-b border-[#202020] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gold-400/10 border border-gold-400/30 text-gold-400 flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {t.customer_portal.title}
              </h3>
              <p className="text-xs text-neutral-400">
                David Silva · (804) 555-0192 · Gold VIP
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#1c1c1c] hover:bg-[#282828] text-neutral-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 py-3 bg-[#121212] border-b border-[#1c1c1c] flex items-center gap-3">
          <button
            onClick={() => setActiveTab('appointments')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'appointments'
                ? 'bg-gold-400 text-black font-extrabold shadow'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {t.customer_portal.my_appointments}
          </button>

          <button
            onClick={() => setActiveTab('loyalty')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'loyalty'
                ? 'bg-gold-400 text-black font-extrabold shadow'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {t.customer_portal.loyalty_points} ({customerPoints} pts)
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'profile'
                ? 'bg-gold-400 text-black font-extrabold shadow'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {t.customer_portal.profile}
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 flex-1 overflow-y-auto space-y-6">
          
          {/* APPOINTMENTS TAB */}
          {activeTab === 'appointments' && (
            <div className="space-y-6">
              
              {/* Upcoming */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400 mb-3 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>{t.customer_portal.upcoming} ({upcomingApts.length})</span>
                </h4>

                {upcomingApts.length === 0 ? (
                  <div className="p-8 bg-[#141414] border border-[#222] rounded-2xl text-center text-neutral-500 text-xs">
                    {t.customer_portal.no_upcoming}
                  </div>
                ) : (
                  <div className="grid gap-3">
                    {upcomingApts.map(apt => (
                      <div
                        key={apt.id}
                        className="p-5 bg-[#141414] border border-gold-400/20 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-base font-bold text-white">{apt.service_name}</span>
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                              {apt.status}
                            </span>
                          </div>
                          <p className="text-xs text-neutral-400 mt-1">
                            With <span className="text-white font-medium">{apt.professional_name}</span> • {apt.start_time.split('T')[0]} @ {apt.start_time.split('T')[1].substring(0, 5)}
                          </p>
                          <p className="text-[11px] text-gold-400 mt-1 font-mono">
                            Deposit: ${apt.deposit_amount} paid · Total: ${apt.total_amount}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={BUSINESS_CONFIG.whatsapp_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-2 bg-[#25D366]/20 text-[#25D366] text-xs font-bold rounded-xl border border-[#25D366]/30 flex items-center gap-1"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Past History with "Book Again" */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
                  {t.customer_portal.past_history} ({pastApts.length})
                </h4>

                <div className="grid gap-3">
                  {pastApts.map(apt => (
                    <div
                      key={apt.id}
                      className="p-4 bg-[#141414] border border-[#222] rounded-2xl flex items-center justify-between"
                    >
                      <div>
                        <p className="text-sm font-bold text-neutral-200">{apt.service_name}</p>
                        <p className="text-xs text-neutral-400 mt-0.5">
                          {apt.professional_name} • {apt.start_time.split('T')[0]}
                        </p>
                      </div>

                      <button
                        onClick={() => { onClose(); onOpenBooking(apt.service_id, apt.professional_id); }}
                        className="px-4 py-2 bg-[#1c1c1c] hover:bg-gold-400 text-neutral-200 hover:text-black font-bold text-xs uppercase tracking-wider rounded-xl border border-[#2c2c2c] transition flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>{t.customer_portal.book_again}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* LOYALTY TAB */}
          {activeTab === 'loyalty' && (
            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-[#181818] to-[#121212] border border-gold-400/30 rounded-3xl flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase font-bold text-gold-400">Available Balance</span>
                  <p className="text-4xl font-black text-white font-serif mt-1">{customerPoints} Points</p>
                  <p className="text-xs text-neutral-400 mt-1">You are $30 away from a Free Botanical Hot Steam Facial.</p>
                </div>
                <div className="w-14 h-14 rounded-2xl gold-gradient flex items-center justify-center text-black">
                  <Award className="w-7 h-7" />
                </div>
              </div>

              <div className="p-5 bg-[#141414] border border-[#262626] rounded-2xl space-y-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-neutral-300">Your Referral Code</h5>
                <p className="font-mono text-sm text-gold-400">{referralCode}</p>
                <p className="text-xs text-neutral-400">Give your friends $5 OFF their first master cut, and get 100 bonus VIP points when they visit.</p>
              </div>
            </div>
          )}

          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="p-6 bg-[#141414] border border-[#242424] rounded-2xl space-y-4 text-xs">
              <div>
                <label className="block text-neutral-400 uppercase font-semibold mb-1">Full Name</label>
                <input type="text" readOnly value="David Silva" className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl p-3 text-white" />
              </div>
              <div>
                <label className="block text-neutral-400 uppercase font-semibold mb-1">Phone Number</label>
                <input type="text" readOnly value="(804) 555-0192" className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl p-3 text-white" />
              </div>
              <div>
                <label className="block text-neutral-400 uppercase font-semibold mb-1">Preferred Specialist</label>
                <input type="text" readOnly value="Gustavo (Master Barber)" className="w-full bg-[#0a0a0a] border border-[#262626] rounded-xl p-3 text-white" />
              </div>
              <p className="text-[11px] text-neutral-500 pt-2">
                To update your contact details or phone preferences, notify our front desk at 4705 Walmsley Blvd or call (804) 440-5800.
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
