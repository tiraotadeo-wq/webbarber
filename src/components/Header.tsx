import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { BUSINESS_CONFIG } from '../config/business';
import { Scissors, ShoppingBag, User, ShieldCheck, MessageSquare, Menu, X, Phone, Calendar } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenBooking: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onOpenAdmin: () => void;
  onOpenAI: () => void;
  cartItems: CartItem[];
  currentView: string;
  onNavigateHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onLanguageChange,
  onOpenBooking,
  onOpenCart,
  onOpenAccount,
  onOpenAdmin,
  onOpenAI,
  cartItems,
  currentView,
  onNavigateHome
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-[#070707]/90 backdrop-blur-md border-b border-[#1c1c1c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={onNavigateHome}>
            <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-black font-black text-xl shadow-lg shadow-gold-400/20">
              <Scissors className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-lg sm:text-xl font-extrabold tracking-wider text-white font-serif uppercase block leading-none">
                El o Ella
              </span>
              <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] text-gold-400 uppercase">
                Estetica Unidex · Richmond
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs tracking-wider uppercase font-semibold text-neutral-300">
            <a href="#services" className="hover:text-gold-400 transition">
              {t.nav.services}
            </a>
            <a href="#team" className="hover:text-gold-400 transition">
              {t.nav.team}
            </a>
            <a href="#walkins" className="hover:text-gold-400 transition flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              {t.nav.walkins}
            </a>
            <a href="#gallery" className="hover:text-gold-400 transition">
              {t.nav.gallery}
            </a>
            <a href="#products" className="hover:text-gold-400 transition">
              {t.nav.products}
            </a>
            <a href="#loyalty" className="hover:text-gold-400 transition">
              {t.nav.loyalty}
            </a>
            <a href="#reviews" className="hover:text-gold-400 transition">
              {t.nav.reviews}
            </a>
            <a href="#contact" className="hover:text-gold-400 transition">
              {t.nav.contact}
            </a>
          </nav>

          {/* Actions & Utilities */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            
            {/* Language Switcher */}
            <div className="flex items-center bg-[#141414] border border-[#282828] rounded-full p-0.5 text-xs font-bold">
              <button
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 rounded-full transition ${lang === 'en' ? 'bg-gold-400 text-black font-extrabold' : 'text-neutral-400 hover:text-white'}`}
              >
                EN
              </button>
              <button
                onClick={() => onLanguageChange('es')}
                className={`px-2.5 py-1 rounded-full transition ${lang === 'es' ? 'bg-gold-400 text-black font-extrabold' : 'text-neutral-400 hover:text-white'}`}
              >
                ES
              </button>
            </div>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              aria-label="Shopping Cart"
              className="relative p-2.5 bg-[#141414] hover:bg-[#202020] border border-[#282828] rounded-full text-neutral-200 hover:text-gold-400 transition"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-400 text-black text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Customer Account Button */}
            <button
              onClick={onOpenAccount}
              aria-label="My Account"
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-[#141414] hover:bg-[#202020] border border-[#282828] rounded-full text-xs font-medium text-neutral-300 hover:text-white transition"
            >
              <User className="w-3.5 h-3.5 text-gold-400" />
              <span>{t.nav.my_account}</span>
            </button>

            {/* Admin Dashboard Portal Link */}
            <button
              onClick={onOpenAdmin}
              aria-label="Admin Portal"
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 bg-[#141414] hover:bg-[#202020] border border-[#282828] rounded-full text-xs font-medium text-neutral-400 hover:text-gold-400 transition"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.nav.admin}</span>
            </button>

            {/* AI Assistant Quick Trigger */}
            <button
              onClick={onOpenAI}
              className="hidden md:flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-amber-950/60 to-yellow-950/60 border border-gold-400/40 hover:border-gold-400 rounded-full text-xs font-bold text-gold-300 transition"
            >
              <MessageSquare className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
              <span>{t.nav.ai_assistant}</span>
            </button>

            {/* Primary Book CTA */}
            <button
              onClick={onOpenBooking}
              className="gold-gradient text-black font-extrabold px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm tracking-wide uppercase shadow-lg shadow-gold-400/20 hover:scale-[1.02] active:scale-95 transition"
            >
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 hidden sm:inline" />
                {t.nav.book_now}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-neutral-400 hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c0c0c] border-b border-[#202020] px-6 py-6 space-y-4 animate-fadeIn">
          <div className="grid grid-cols-2 gap-3 text-sm font-medium">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 bg-[#141414] rounded-xl text-neutral-200 hover:text-gold-400 flex items-center gap-2"
            >
              <Scissors className="w-4 h-4 text-gold-400" />
              {t.nav.services}
            </a>
            <a
              href="#team"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 bg-[#141414] rounded-xl text-neutral-200 hover:text-gold-400 flex items-center gap-2"
            >
              <User className="w-4 h-4 text-gold-400" />
              {t.nav.team}
            </a>
            <a
              href="#walkins"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 bg-[#141414] rounded-xl text-neutral-200 hover:text-gold-400 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              {t.nav.walkins}
            </a>
            <a
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 bg-[#141414] rounded-xl text-neutral-200 hover:text-gold-400 flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4 text-gold-400" />
              {t.nav.products}
            </a>
            <a
              href="#loyalty"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 bg-[#141414] rounded-xl text-neutral-200 hover:text-gold-400 flex items-center gap-2"
            >
              🎁 {t.nav.loyalty}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 bg-[#141414] rounded-xl text-neutral-200 hover:text-gold-400 flex items-center gap-2"
            >
              📍 {t.nav.contact}
            </a>
          </div>

          <div className="pt-2 border-t border-[#1f1f1f] flex flex-col gap-2.5">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAccount(); }}
              className="w-full py-2.5 bg-[#171717] border border-[#2a2a2a] rounded-xl text-sm font-semibold flex items-center justify-center gap-2 text-neutral-200"
            >
              <User className="w-4 h-4 text-gold-400" />
              {t.nav.my_account}
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAI(); }}
              className="w-full py-2.5 bg-gradient-to-r from-amber-950/60 to-yellow-950/60 border border-gold-400/50 rounded-xl text-sm font-bold text-gold-300 flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-gold-400" />
              {t.nav.ai_assistant} (24/7 Chat & Voice)
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }}
              className="w-full py-2 bg-[#121212] border border-[#222] rounded-xl text-xs font-semibold text-neutral-400 flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.nav.admin} Management
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
