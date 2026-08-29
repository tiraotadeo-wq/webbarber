import React from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { BUSINESS_CONFIG } from '../config/business';
import { Calendar, Scissors, Phone, MessageCircle, MapPin, Clock, Star, ShieldCheck, Sparkles } from 'lucide-react';

interface HeroProps {
  lang: Language;
  onOpenBooking: () => void;
  onOpenAI: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onOpenBooking, onOpenAI }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section className="relative min-h-[92vh] flex items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#070707]">
      {/* Editorial Background image with atmospheric lighting */}
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none filter grayscale contrast-125"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070')` }}
      />
      
      {/* Subtle radial gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold-400/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#070707]/70 to-[#070707] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto w-full z-10">
        
        {/* Top Master Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#141414] border border-gold-400/30 text-gold-400 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-6 shadow-xl">
          <Sparkles className="w-4 h-4 text-gold-400" />
          <span>{t.hero.badge}</span>
          <span className="w-1 h-1 rounded-full bg-gold-400"></span>
          <span className="text-neutral-300 font-normal">Richmond, VA</span>
        </div>

        {/* Master Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white font-serif tracking-tight leading-[1.03] max-w-5xl">
          {t.hero.headline_1} <br />
          <span className="gold-text-gradient font-sans italic font-extrabold">{t.hero.headline_2}</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-xl text-neutral-400 max-w-2xl font-normal leading-relaxed">
          {t.hero.subhead}
        </p>

        {/* Action Buttons */}
        <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5">
          {/* Main Booking Button */}
          <button
            onClick={onOpenBooking}
            className="gold-gradient text-black font-black text-base sm:text-lg px-8 sm:px-10 py-4 sm:py-4.5 rounded-full shadow-2xl shadow-gold-400/25 hover:scale-[1.03] active:scale-95 transition flex items-center gap-3 uppercase tracking-wider group"
          >
            <Calendar className="w-5 h-5 stroke-[2.5] group-hover:rotate-12 transition-transform" />
            <span>{t.hero.cta_book}</span>
          </button>

          {/* Secondary Services Anchor */}
          <a
            href="#services"
            className="px-7 py-4 rounded-full bg-[#141414] hover:bg-[#202020] border border-[#2a2a2a] text-neutral-200 hover:text-gold-400 font-bold text-sm sm:text-base tracking-wide transition flex items-center gap-2"
          >
            <Scissors className="w-4 h-4 text-gold-400" />
            <span>{t.hero.cta_services}</span>
          </a>

          {/* WhatsApp Direct Link */}
          <a
            href={BUSINESS_CONFIG.whatsapp_link}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-4 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#25D366] font-bold text-sm sm:text-base transition flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.hero.cta_whatsapp}</span>
          </a>
        </div>

        {/* Bottom Trust & Detail Row */}
        <div className="mt-12 pt-8 border-t border-[#1a1a1a] grid grid-cols-2 md:grid-cols-4 gap-6 text-xs sm:text-sm text-neutral-400">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#141414] rounded-xl border border-[#262626] text-gold-400">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-neutral-200 font-semibold">{lang === 'es' ? 'Lun–Sáb 9:30am–7:30pm' : 'Mon–Sat 9:30am–7:30pm'}</p>
              <p className="text-neutral-500 text-xs">{lang === 'es' ? 'Dom 10am–4pm' : 'Sun 10am–4pm'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#141414] rounded-xl border border-[#262626] text-gold-400">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="text-neutral-200 font-semibold">{BUSINESS_CONFIG.address}</p>
              <p className="text-neutral-500 text-xs">{BUSINESS_CONFIG.city}, {BUSINESS_CONFIG.state} {BUSINESS_CONFIG.zip}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#141414] rounded-xl border border-[#262626] text-gold-400">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <a href={`tel:${BUSINESS_CONFIG.phone_raw}`} className="text-neutral-200 font-semibold hover:text-gold-400">
                {BUSINESS_CONFIG.phone}
              </a>
              <p className="text-neutral-500 text-xs">{lang === 'es' ? 'Citas y Walk-ins' : 'Appointments & Walk-ins'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#141414] rounded-xl border border-[#262626] text-gold-400">
              <Star className="w-4 h-4 fill-gold-400" />
            </div>
            <div>
              <p className="text-neutral-200 font-semibold">4.9 ★★★★★</p>
              <p className="text-neutral-500 text-xs">{lang === 'es' ? 'Calificación Verificada' : 'Verified Google Rating'}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
