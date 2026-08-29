import React from 'react';
import { X, Shield, FileText, RefreshCw, AlertCircle } from 'lucide-react';
import { Language } from '../config/translations';

interface LegalModalsProps {
  type: 'privacy' | 'terms' | 'cancellation' | 'refund' | null;
  onClose: () => void;
  lang: Language;
}

export const LegalModals: React.FC<LegalModalsProps> = ({ type, onClose, lang }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#111111] border border-[#262626] rounded-3xl p-6 sm:p-8 max-h-[80vh] overflow-y-auto shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#1c1c1c] hover:bg-[#282828] text-neutral-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        {type === 'privacy' && (
          <div className="space-y-4 text-xs sm:text-sm text-neutral-300 leading-relaxed">
            <div className="flex items-center gap-2 text-gold-400 font-bold uppercase tracking-wider mb-2">
              <Shield className="w-5 h-5" />
              <span>Privacy Policy / Política de Privacidad</span>
            </div>
            <h3 className="text-xl font-bold text-white font-serif">Data Protection & Client Privacy</h3>
            <p>
              At El o Ella Estetica Unidex (4705 Walmsley Blvd, Richmond, VA 23234), we strictly safeguard your personal details, phone numbers, and appointment histories.
            </p>
            <h4 className="font-bold text-white pt-2">1. SMS & Appointment Reminders</h4>
            <p>
              By providing your telephone number, you consent to receive transactional SMS notifications regarding your booked chairs, 24-hour confirmations, and queue notifications. You may reply STOP at any time to opt out.
            </p>
            <h4 className="font-bold text-white pt-2">2. Payment & Card Information</h4>
            <p>
              All deposits and checkout transactions are processed through end-to-end PCI-DSS compliant payment gateways (Stripe). No credit card numbers are stored on our servers.
            </p>
          </div>
        )}

        {type === 'terms' && (
          <div className="space-y-4 text-xs sm:text-sm text-neutral-300 leading-relaxed">
            <div className="flex items-center gap-2 text-gold-400 font-bold uppercase tracking-wider mb-2">
              <FileText className="w-5 h-5" />
              <span>Terms of Service / Términos de Servicio</span>
            </div>
            <h3 className="text-xl font-bold text-white font-serif">Salon Policies & Conduct</h3>
            <p>
              By scheduling an appointment or walking in to El o Ella Estetica Unidex, you agree to respect our stylists and scheduled time slots.
            </p>
            <h4 className="font-bold text-white pt-2">1. Punctuality Grace Period</h4>
            <p>
              Please arrive 5 minutes prior to your designated slot. We offer a 10-minute grace period. Beyond 15 minutes, appointments may be offered to waiting walk-in clients.
            </p>
          </div>
        )}

        {type === 'cancellation' && (
          <div className="space-y-4 text-xs sm:text-sm text-neutral-300 leading-relaxed">
            <div className="flex items-center gap-2 text-gold-400 font-bold uppercase tracking-wider mb-2">
              <AlertCircle className="w-5 h-5" />
              <span>Cancellation Policy / Política de Cancelación</span>
            </div>
            <h3 className="text-xl font-bold text-white font-serif">2-Hour Notice Window</h3>
            <p>
              We understand schedules change. You may reschedule or cancel your appointment with at least 2 hours advance notice via your account or by calling (804) 440-5800.
            </p>
            <p>
              For cancellations made with greater than 2 hours notice, your $10 deposit is automatically preserved as store credit for your next visit.
            </p>
          </div>
        )}

        {type === 'refund' && (
          <div className="space-y-4 text-xs sm:text-sm text-neutral-300 leading-relaxed">
            <div className="flex items-center gap-2 text-gold-400 font-bold uppercase tracking-wider mb-2">
              <RefreshCw className="w-5 h-5" />
              <span>Refund Policy / Política de Devoluciones</span>
            </div>
            <h3 className="text-xl font-bold text-white font-serif">Satisfaction Guarantee</h3>
            <p>
              Your satisfaction with our craft is guaranteed. If you feel any fade, beard edge, or styling adjustment is needed, notify our master stylist within 48 hours for a complimentary refinement.
            </p>
            <p>
              Unopened styling products and pomades may be returned within 14 days with receipt for a full refund.
            </p>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-[#222]">
          <button
            onClick={onClose}
            className="w-full py-3 gold-gradient text-black font-extrabold text-xs uppercase tracking-wider rounded-xl shadow"
          >
            {lang === 'es' ? 'Entendido y Cerrar' : 'Acknowledge & Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
