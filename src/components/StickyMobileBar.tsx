import React from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { BUSINESS_CONFIG } from '../config/business';
import { Calendar, Phone, MessageCircle, MapPin } from 'lucide-react';

interface StickyMobileBarProps {
  lang: Language;
  onOpenBooking: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ lang, onOpenBooking }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0c0c0c]/95 backdrop-blur-md border-t border-[#222] p-2.5 px-4 flex items-center justify-between gap-2 shadow-2xl">
      {/* Call Direct */}
      <a
        href={`tel:${BUSINESS_CONFIG.phone_raw}`}
        className="p-3 bg-[#181818] border border-[#2a2a2a] text-neutral-200 rounded-xl flex items-center justify-center"
        aria-label="Call Salon"
      >
        <Phone className="w-4 h-4 text-gold-400" />
      </a>

      {/* WhatsApp Direct */}
      <a
        href={BUSINESS_CONFIG.whatsapp_link}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] rounded-xl flex items-center justify-center"
        aria-label="WhatsApp Salon"
      >
        <MessageCircle className="w-4 h-4" />
      </a>

      {/* Directions */}
      <a
        href={BUSINESS_CONFIG.google_maps_url}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-[#181818] border border-[#2a2a2a] text-neutral-200 rounded-xl flex items-center justify-center"
        aria-label="Google Maps"
      >
        <MapPin className="w-4 h-4 text-gold-400" />
      </a>

      {/* Primary Book CTA */}
      <button
        onClick={onOpenBooking}
        className="flex-1 py-3 px-4 gold-gradient text-black font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-gold-400/20 flex items-center justify-center gap-1.5"
      >
        <Calendar className="w-3.5 h-3.5" />
        <span>{t.nav.book_now}</span>
      </button>
    </div>
  );
};
