import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { WalkIn } from '../types';
import { db } from '../lib/database/db';
import { Users, Clock, Plus, CheckCircle, UserCheck } from 'lucide-react';

interface WalkInQueueSectionProps {
  lang: Language;
  walkins: WalkIn[];
  onWalkInAdded: () => void;
}

export const WalkInQueueSection: React.FC<WalkInQueueSectionProps> = ({
  lang,
  walkins,
  onWalkInAdded
}) => {
  const [showCheckInModal, setShowCheckInModal] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState('Master Haircut & Hot Towel');
  const t = TRANSLATIONS[lang];

  const waitingCount = walkins.filter(w => w.status === 'waiting' || w.status === 'in_chair').length;
  const currentWaitMinutes = Math.max(10, waitingCount * 20);

  const handleCheckInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    db.addWalkIn({
      customer_name: name,
      customer_phone: phone,
      service_id: 'srv-1',
      service_name: selectedService,
      professional_name: 'First Available Master'
    });

    setShowCheckInModal(false);
    setName('');
    setPhone('');
    onWalkInAdded();
  };

  return (
    <section id="walkins" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0b0b0b] border-t border-[#1a1a1a]">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wider uppercase mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>{t.walkin.title}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white font-serif">
              {lang === 'es' ? 'Fila en Tiempo Real' : 'Real-time Chair Queue'}
            </h2>
            <p className="text-neutral-400 text-sm mt-2 max-w-xl">
              {t.walkin.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Live estimated wait badge */}
            <div className="p-4 bg-[#141414] border border-[#262626] rounded-2xl flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gold-400/10 text-gold-400">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-neutral-400 uppercase font-semibold">{t.walkin.estimated_wait}</p>
                <p className="text-2xl font-black text-white font-serif">~{currentWaitMinutes} <span className="text-sm font-sans font-medium text-neutral-400">{t.walkin.mins}</span></p>
              </div>
            </div>

            <button
              onClick={() => setShowCheckInModal(true)}
              className="py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition flex items-center gap-2 shadow-lg shadow-emerald-950"
            >
              <Plus className="w-4 h-4" />
              <span>{t.walkin.join_queue_cta}</span>
            </button>
          </div>
        </div>

        {/* Queue Board Table */}
        <div className="bg-[#121212] border border-[#222] rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-5 border-b border-[#1c1c1c] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-gold-400" />
              <span className="text-sm font-bold text-white uppercase tracking-wider">
                {waitingCount} {t.walkin.in_queue}
              </span>
            </div>
            <span className="text-xs text-neutral-500">
              {lang === 'es' ? 'Actualizado cada minuto' : 'Live updates active'}
            </span>
          </div>

          <div className="divide-y divide-[#1c1c1c]">
            {walkins.map((w, index) => (
              <div key={w.id} className="p-4 sm:p-5 flex items-center justify-between hover:bg-[#161616] transition">
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center font-mono font-bold text-xs text-neutral-400">
                    #{index + 1}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-white">{w.customer_name}</p>
                    <p className="text-xs text-neutral-400 mt-0.5">{w.service_name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs text-neutral-400 font-mono">
                      {lang === 'es' ? 'Llegó' : 'Arrived'}: {w.arrival_time}
                    </p>
                    <p className="text-[11px] text-gold-400">
                      {w.status === 'in_chair' ? 'In Chair' : `~${w.estimated_wait_minutes}m wait`}
                    </p>
                  </div>

                  <span className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                    w.status === 'in_chair'
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                      : w.status === 'waiting'
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                      : 'bg-neutral-800 text-neutral-400'
                  }`}>
                    {w.status === 'in_chair' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />}
                    {w.status === 'in_chair' ? t.walkin.status_in_chair : t.walkin.status_waiting}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Walk-in Check In Modal */}
      {showCheckInModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#141414] border border-[#282828] rounded-3xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-1">
              {t.walkin.join_queue_cta}
            </h3>
            <p className="text-xs text-neutral-400 mb-5">
              {lang === 'es' ? 'Te agregaremos a la fila presencial de 4705 Walmsley Blvd.' : 'We will reserve your place in line at 4705 Walmsley Blvd.'}
            </p>

            <form onSubmit={handleCheckInSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase mb-1">{t.booking.your_name} *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mateo Silva"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl px-4 py-2.5 text-white text-sm focus:border-gold-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase mb-1">{t.booking.your_phone}</label>
                <input
                  type="tel"
                  placeholder="(804) 555-0182"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl px-4 py-2.5 text-white text-sm focus:border-gold-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase mb-1">{t.booking.step1}</label>
                <select
                  value={selectedService}
                  onChange={e => setSelectedService(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl px-4 py-2.5 text-white text-sm focus:border-gold-400 focus:outline-none"
                >
                  <option>Master Haircut & Hot Towel ($35)</option>
                  <option>Skin Fade + Beard Sculpt ($48)</option>
                  <option>Signature Beard Sculpting ($25)</option>
                  <option>Women Cut & Silk Blowout ($55)</option>
                  <option>Kids Haircut ($28)</option>
                </select>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowCheckInModal(false)}
                  className="flex-1 py-2.5 bg-[#1f1f1f] text-neutral-300 font-bold text-xs rounded-xl"
                >
                  {lang === 'es' ? 'Cancelar' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 gold-gradient text-black font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg"
                >
                  {lang === 'es' ? 'Unirme a la Fila' : 'Join Live Line'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
