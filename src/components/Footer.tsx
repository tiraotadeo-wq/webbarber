import React from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { BUSINESS_CONFIG } from '../config/business';
import { Scissors, Phone, MapPin, Mail, Instagram, Facebook, ShieldCheck } from 'lucide-react';

interface FooterProps {
  lang: Language;
  onOpenLegal: (type: 'privacy' | 'terms' | 'cancellation' | 'refund') => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenLegal, onOpenAdmin }) => {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-[#050505] border-t border-[#1a1a1a] pt-16 pb-28 sm:pb-16 px-4 sm:px-6 lg:px-8 text-neutral-400 text-xs">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center text-black font-black">
                <Scissors className="w-4 h-4 stroke-[2.5]" />
              </div>
              <span className="text-lg font-extrabold text-white font-serif tracking-wider uppercase">
                El o Ella Estetica Unidex
              </span>
            </div>

            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
              {lang === 'es'
                ? 'El estándar maestro en cortes de cabello, perfilados de barba, tratamientos estéticos y coloración en Richmond, Virginia.'
                : 'The premier luxury grooming, haircut, and aesthetic styling sanctuary located in South Richmond, Virginia.'}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={BUSINESS_CONFIG.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-[#141414] hover:bg-[#202020] text-neutral-300 hover:text-gold-400 border border-[#242424] transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_CONFIG.facebook_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-[#141414] hover:bg-[#202020] text-neutral-300 hover:text-gold-400 border border-[#242424] transition"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">{t.footer.quick_links}</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-gold-400 transition">{t.nav.services}</a></li>
              <li><a href="#team" className="hover:text-gold-400 transition">{t.nav.team}</a></li>
              <li><a href="#walkins" className="hover:text-gold-400 transition">{t.nav.walkins}</a></li>
              <li><a href="#gallery" className="hover:text-gold-400 transition">{t.nav.gallery}</a></li>
              <li><a href="#products" className="hover:text-gold-400 transition">{t.nav.products}</a></li>
              <li><a href="#loyalty" className="hover:text-gold-400 transition">{t.nav.loyalty}</a></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">{t.footer.legal_links}</h4>
            <ul className="space-y-2">
              <li><button onClick={() => onOpenLegal('privacy')} className="hover:text-gold-400 transition text-left">{t.footer.privacy}</button></li>
              <li><button onClick={() => onOpenLegal('terms')} className="hover:text-gold-400 transition text-left">{t.footer.terms}</button></li>
              <li><button onClick={() => onOpenLegal('cancellation')} className="hover:text-gold-400 transition text-left">{t.footer.cancellation}</button></li>
              <li><button onClick={() => onOpenLegal('refund')} className="hover:text-gold-400 transition text-left">{t.footer.refund_policy}</button></li>
              <li>
                <button onClick={onOpenAdmin} className="hover:text-gold-400 transition text-left flex items-center gap-1 mt-2 text-neutral-500">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Management</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Richmond Local Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Richmond Studio</h4>
            <div className="space-y-2 text-neutral-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-gold-400 mt-0.5 flex-shrink-0" />
                <span>4705 Walmsley Blvd, Richmond, VA 23234</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                <a href={`tel:${BUSINESS_CONFIG.phone_raw}`} className="hover:text-gold-400 font-semibold">{BUSINESS_CONFIG.phone}</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                <span>{BUSINESS_CONFIG.email}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#181818] flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-500 text-[11px]">
          <p>© {new Date().getFullYear()} El o Ella Estetica Unidex. {t.footer.rights}.</p>
          <p className="flex items-center gap-2">
            <span>Crafted for Gustavo & Team</span>
            <span>•</span>
            <span>Richmond, Virginia</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
