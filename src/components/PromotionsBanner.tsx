import React from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { Promotion } from '../types';
import { Tag, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface PromotionsBannerProps {
  lang: Language;
  promotions: Promotion[];
  onOpenBooking: () => void;
}

export const PromotionsBanner: React.FC<PromotionsBannerProps> = ({
  lang,
  promotions,
  onOpenBooking
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-950/40 via-[#100e08] to-amber-950/40 border-y border-gold-400/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          
          <div className="flex items-center gap-4 text-center lg:text-left">
            <div className="hidden sm:flex w-12 h-12 rounded-2xl gold-gradient items-center justify-center text-black shadow-lg shadow-gold-400/20 flex-shrink-0">
              <Tag className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-gold-400/20 text-gold-400 text-[11px] font-bold uppercase tracking-wider mb-1">
                <Sparkles className="w-3 h-3" />
                <span>{t.promotions.title}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white font-serif">
                {lang === 'es' ? 'Martes y Miércoles de Vapor Facial Gratis' : 'Midweek Special: Free Hot Steam Facial'}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mt-1 max-w-2xl">
                {lang === 'es'
                  ? 'Recibe una toalla aromática y tratamiento de vapor purificante sin costo con cualquier paquete de Corte + Barba. Usa el código WELCOME5 en tu primera reserva.'
                  : 'Receive complimentary botanical steam and hot towel treatment with any Haircut + Beard Combo. Use code WELCOME5 for $5 OFF.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenBooking}
              className="px-6 py-3 rounded-full gold-gradient text-black font-extrabold text-xs uppercase tracking-wider hover:scale-105 active:scale-95 transition flex items-center gap-2 shadow-lg shadow-gold-400/20 whitespace-nowrap"
            >
              <span>{t.promotions.claim_offer}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
