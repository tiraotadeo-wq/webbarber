import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { CartItem } from '../types';
import { db } from '../lib/database/db';
import { X, Trash2, ShoppingBag, Plus, Minus, CreditCard, ShieldCheck, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, qty: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  lang,
  cartItems,
  onUpdateQuantity,
  onClearCart
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const t = TRANSLATIONS[lang];

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const taxRate = 0.053; // VA 5.3%
  const discountedSubtotal = Math.max(0, subtotal - couponDiscount);
  const tax = discountedSubtotal * taxRate;
  const total = discountedSubtotal + tax;

  const handleApplyCoupon = () => {
    if (!couponCode) return;
    const result = db.validateCoupon(couponCode, subtotal, 'products');
    if (result.valid) {
      setCouponDiscount(result.discount);
      setCouponMessage({ text: result.message, isError: false });
    } else {
      setCouponDiscount(0);
      setCouponMessage({ text: result.message, isError: true });
    }
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      db.createOrder({
        customer_name: 'Walk-in Boutique Client',
        customer_email: 'client@eloellaestetica.com',
        customer_phone: '(804) 555-0199',
        items: cartItems.map(item => ({
          product_id: item.product.id,
          name: item.product.name,
          price: item.product.price,
          quantity: item.quantity
        })),
        subtotal,
        tax,
        discount: couponDiscount,
        total,
        status: 'paid',
        payment_method: 'stripe'
      });

      setCheckoutComplete(true);
      onClearCart();
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
    } catch (e) {
      console.error(e);
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm animate-fadeIn flex justify-end">
      <div className="relative w-full max-w-md bg-[#0f0f0f] border-l border-[#242424] shadow-2xl flex flex-col justify-between h-full">
        
        {/* Header */}
        <div className="p-5 border-b border-[#1f1f1f] flex items-center justify-between bg-[#141414]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-gold-400" />
            <h3 className="font-bold text-white text-base">{t.products.cart_title}</h3>
            <span className="text-xs bg-[#242424] text-neutral-300 px-2 py-0.5 rounded-full font-mono">
              {cartItems.reduce((a, b) => a + b.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-white rounded-full bg-[#1c1c1c] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto">
          {checkoutComplete ? (
            <div className="text-center py-12 space-y-4 animate-fadeIn">
              <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center text-black mx-auto shadow-xl">
                <CheckCircle className="w-7 h-7 stroke-[2.5]" />
              </div>
              <h4 className="text-xl font-bold text-white font-serif">
                {lang === 'es' ? '¡Pedido Confirmado con Éxito!' : 'Order Placed Successfully!'}
              </h4>
              <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                {lang === 'es' ? 'Tu recibo ha sido generado y tus productos están reservados para entrega inmediata o en tienda.' : 'Your receipt has been generated and your products are packed for immediate pickup at 4705 Walmsley Blvd.'}
              </p>
              <button
                onClick={() => { setCheckoutComplete(false); onClose(); }}
                className="py-3 px-6 gold-gradient text-black font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg mt-4"
              >
                {lang === 'es' ? 'Cerrar' : 'Done'}
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="text-center py-16 text-neutral-500 space-y-3">
              <ShoppingBag className="w-12 h-12 mx-auto text-neutral-700 stroke-1" />
              <p className="text-sm font-medium">{t.products.cart_empty}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map(item => (
                <div
                  key={item.product.id}
                  className="p-3.5 bg-[#141414] border border-[#222] rounded-2xl flex items-center justify-between gap-3"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-14 h-14 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white truncate">
                      {lang === 'es' ? item.product.name_es : item.product.name}
                    </p>
                    <p className="text-xs text-gold-400 font-semibold mt-0.5">
                      ${item.product.price} each
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1 rounded bg-[#202020] text-neutral-300 hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-white px-1 font-mono">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1 rounded bg-[#202020] text-neutral-300 hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs font-bold text-white">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, 0)}
                      className="text-neutral-500 hover:text-rose-400 p-1 mt-2 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Checkout Summary */}
        {!checkoutComplete && cartItems.length > 0 && (
          <div className="p-6 border-t border-[#1f1f1f] bg-[#141414] space-y-4">
            {/* Coupon input */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Promo code (e.g. WELCOME5)"
                value={couponCode}
                onChange={e => setCouponCode(e.target.value.toUpperCase())}
                className="flex-1 bg-[#0a0a0a] border border-[#282828] rounded-xl px-3 py-2 text-white text-xs uppercase focus:border-gold-400 focus:outline-none"
              />
              <button
                onClick={handleApplyCoupon}
                className="px-3.5 py-2 bg-[#202020] text-neutral-200 font-bold text-xs rounded-xl border border-[#333]"
              >
                Apply
              </button>
            </div>
            {couponMessage && (
              <p className={`text-[11px] ${couponMessage.isError ? 'text-rose-400' : 'text-emerald-400'}`}>
                {couponMessage.text}
              </p>
            )}

            {/* Calculations */}
            <div className="space-y-1.5 text-xs text-neutral-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white font-medium">${subtotal.toFixed(2)}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Coupon Discount</span>
                  <span>-${couponDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>{t.products.tax}</span>
                <span className="text-white font-medium">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-[#242424]">
                <span>{t.products.total}</span>
                <span className="text-gold-400 text-base">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              disabled={isCheckingOut}
              onClick={handleCheckout}
              className="w-full py-3.5 gold-gradient text-black font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-xl shadow-gold-400/20 hover:opacity-95 transition flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              <span>{isCheckingOut ? 'Processing...' : t.products.checkout}</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
