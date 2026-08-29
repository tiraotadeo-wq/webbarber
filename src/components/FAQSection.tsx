import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface FAQSectionProps {
  lang: Language;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ lang }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = TRANSLATIONS[lang];

  const faqs = [
    {
      q: t.faq.q1,
      a: t.faq.a1
    },
    {
      q: t.faq.q2,
      a: t.faq.a2
    },
    {
      q: t.faq.q3,
      a: t.faq.a3
    },
    {
      q: t.faq.q4,
      a: t.faq.a4
    },
    {
      q: lang === 'es' ? '¿Tienen estacionamiento en el local?' : 'Is there on-site parking available?',
      a: lang === 'es'
        ? 'Sí, contamos con un amplio estacionamiento privado gratuito justo al frente de nuestras instalaciones en 4705 Walmsley Blvd.'
        : 'Yes, we have dedicated free private parking directly in front of our salon entrance on 4705 Walmsley Blvd.'
    },
    {
      q: lang === 'es' ? '¿Cuáles son las formas de pago aceptadas?' : 'What payment methods do you accept?',
      a: lang === 'es'
        ? 'Aceptamos tarjetas de crédito/débito (Visa, Mastercard, AMEX), Apple Pay, Google Pay, Zelle y Efectivo.'
        : 'We accept all major credit/debit cards (Visa, Mastercard, AMEX), Apple Pay, Google Pay, Zelle, and Cash in-store.'
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#070707] border-t border-[#1a1a1a]">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-xs font-semibold tracking-widest uppercase mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t.faq.title}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-serif tracking-tight">
            {lang === 'es' ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
          </h2>
          <p className="mt-3 text-neutral-400 text-sm">
            {t.faq.subtitle}
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="bg-[#121212] border border-[#242424] rounded-2xl overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-[#181818] transition"
                >
                  <span className="text-sm sm:text-base font-bold text-white">
                    {faq.q}
                  </span>
                  <div className="p-1.5 rounded-full bg-[#1e1e1e] text-gold-400 flex-shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-neutral-300 leading-relaxed border-t border-[#1c1c1c] pt-4 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
