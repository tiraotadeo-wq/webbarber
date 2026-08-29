import React, { useState, useEffect } from 'react';
import { Language } from './config/translations';
import { db } from './lib/database/db';
import { CartItem, Product, Appointment } from './types';

// Components
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BookingModal } from './components/BookingModal';
import { WalkInQueueSection } from './components/WalkInQueueSection';
import { TeamSection } from './components/TeamSection';
import { GallerySection } from './components/GallerySection';
import { ProductsSection } from './components/ProductsSection';
import { CartDrawer } from './components/CartDrawer';
import { LoyaltySection } from './components/LoyaltySection';
import { PromotionsBanner } from './components/PromotionsBanner';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationContactSection } from './components/LocationContactSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { AIChatModal } from './components/AIChatModal';
import { CustomerPortal } from './components/CustomerPortal';
import { AdminPlatform } from './components/AdminPlatform';
import { LegalModals } from './components/LegalModals';

export function App() {
  const [lang, setLang] = useState<Language>('es'); // Default to Spanish as requested for Gustavo & Richmond clientele, toggleable to EN
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  
  // Modals & Drawers
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [initialBookingServiceId, setInitialBookingServiceId] = useState<string | undefined>();
  const [initialBookingProfessionalId, setInitialBookingProfessionalId] = useState<string | undefined>();
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [customerPortalOpen, setCustomerPortalOpen] = useState(false);
  const [adminPlatformOpen, setAdminPlatformOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'cancellation' | 'refund' | null>(null);

  // Dynamic Data
  const [services, setServices] = useState(db.getServices());
  const [professionals, setProfessionals] = useState(db.getProfessionals());
  const [walkins, setWalkins] = useState(db.getWalkIns());
  const [products, setProducts] = useState(db.getProducts());
  const [gallery, setGallery] = useState(db.getGallery());
  const [reviews, setReviews] = useState(db.getReviews());
  const [loyaltyRewards, setLoyaltyRewards] = useState(db.getLoyaltyRewards());
  const [promotions, setPromotions] = useState(db.getPromotions());

  const refreshData = () => {
    setServices(db.getServices());
    setProfessionals(db.getProfessionals());
    setWalkins(db.getWalkIns());
    setProducts(db.getProducts());
    setReviews(db.getReviews());
  };

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartDrawerOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCartItems(prev => prev.filter(item => item.product.id !== productId));
    } else {
      setCartItems(prev =>
        prev.map(item => (item.product.id === productId ? { ...item, quantity: qty } : item))
      );
    }
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Booking triggers
  const handleOpenBooking = (serviceId?: string, profId?: string) => {
    setInitialBookingServiceId(serviceId);
    setInitialBookingProfessionalId(profId);
    setBookingModalOpen(true);
  };

  const handleAppointmentCreated = (apt: Appointment) => {
    refreshData();
  };

  return (
    <div className="min-h-screen bg-[#070707] text-[#f3f4f6] selection:bg-gold-400 selection:text-black">
      
      {/* Top Header */}
      <Header
        lang={lang}
        onLanguageChange={setLang}
        onOpenBooking={() => handleOpenBooking()}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenAccount={() => setCustomerPortalOpen(true)}
        onOpenAdmin={() => setAdminPlatformOpen(true)}
        onOpenAI={() => setAiChatOpen(true)}
        cartItems={cartItems}
        currentView="home"
        onNavigateHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      {/* Main Content */}
      <main>
        <Hero
          lang={lang}
          onOpenBooking={() => handleOpenBooking()}
          onOpenAI={() => setAiChatOpen(true)}
        />

        <PromotionsBanner
          lang={lang}
          promotions={promotions}
          onOpenBooking={() => handleOpenBooking()}
        />

        <ServicesSection
          lang={lang}
          services={services}
          professionals={professionals}
          onSelectServiceForBooking={serviceId => handleOpenBooking(serviceId)}
        />

        <WalkInQueueSection
          lang={lang}
          walkins={walkins}
          onWalkInAdded={refreshData}
        />

        <TeamSection
          lang={lang}
          professionals={professionals}
          onSelectProfessionalForBooking={profId => handleOpenBooking(undefined, profId)}
        />

        <GallerySection
          lang={lang}
          gallery={gallery}
        />

        <ProductsSection
          lang={lang}
          products={products}
          onAddToCart={handleAddToCart}
        />

        <LoyaltySection
          lang={lang}
          rewards={loyaltyRewards}
          userPoints={320}
        />

        <ReviewsSection
          lang={lang}
          reviews={reviews}
          onReviewAdded={refreshData}
        />

        <LocationContactSection
          lang={lang}
        />

        <FAQSection
          lang={lang}
        />
      </main>

      {/* Footer */}
      <Footer
        lang={lang}
        onOpenLegal={type => setLegalModalType(type)}
        onOpenAdmin={() => setAdminPlatformOpen(true)}
      />

      {/* Sticky Mobile Bar */}
      <StickyMobileBar
        lang={lang}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Floating AI Concierge Trigger Button */}
      <button
        onClick={() => setAiChatOpen(true)}
        className="fixed bottom-20 sm:bottom-8 right-6 z-40 p-4 rounded-full gold-gradient text-black font-extrabold shadow-2xl shadow-gold-400/30 hover:scale-110 active:scale-95 transition-transform flex items-center gap-2.5 group"
        aria-label="Open AI Concierge"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-black animate-ping" />
        <span className="hidden sm:inline text-xs uppercase tracking-wider">
          {lang === 'es' ? '✦ Asistente AI 24/7' : '✦ AI Concierge 24/7'}
        </span>
      </button>

      {/* Modals & Dialogs */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        lang={lang}
        initialServiceId={initialBookingServiceId}
        initialProfessionalId={initialBookingProfessionalId}
        onAppointmentCreated={handleAppointmentCreated}
      />

      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        lang={lang}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onClearCart={handleClearCart}
      />

      <CustomerPortal
        isOpen={customerPortalOpen}
        onClose={() => setCustomerPortalOpen(false)}
        lang={lang}
        onOpenBooking={(serviceId, profId) => handleOpenBooking(serviceId, profId)}
      />

      <AdminPlatform
        isOpen={adminPlatformOpen}
        onClose={() => setAdminPlatformOpen(false)}
        lang={lang}
      />

      <AIChatModal
        isOpen={aiChatOpen}
        onClose={() => setAiChatOpen(false)}
        lang={lang}
        onOpenBookingWithDetails={(serviceId, profId) => handleOpenBooking(serviceId, profId)}
      />

      <LegalModals
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        lang={lang}
      />

    </div>
  );
}
export default App;
