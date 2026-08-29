import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { BUSINESS_CONFIG } from '../config/business';
import { MapPin, Phone, Mail, Clock, Navigation, MessageCircle, Send, Check } from 'lucide-react';

interface LocationContactSectionProps {
  lang: Language;
}

export const LocationContactSection: React.FC<LocationContactSectionProps> = ({ lang }) => {
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const t = TRANSLATIONS[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', phone: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-xs font-semibold tracking-widest uppercase mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>{t.contact.title}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-serif tracking-tight">
            {lang === 'es' ? 'Visítanos en Richmond, Virginia' : 'Richmond Studio & Contact'}
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base font-normal">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Contact Info & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Details Card */}
          <div className="space-y-6">
            
            {/* Main Info Box */}
            <div className="p-8 bg-[#121212] border border-[#242424] rounded-3xl space-y-6 shadow-xl">
              
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold-400/10 border border-gold-400/20 text-gold-400 rounded-2xl">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-400">{t.contact.address_title}</h4>
                  <p className="text-lg font-bold text-white mt-1">{BUSINESS_CONFIG.full_address}</p>
                  <p className="text-xs text-neutral-400 mt-0.5">{lang === 'es' ? 'Estacionamiento privado gratuito en el establecimiento' : 'Free private parking available for all clients'}</p>
                  
                  <a
                    href={BUSINESS_CONFIG.google_maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 font-bold text-xs uppercase tracking-wider mt-3"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{t.contact.get_directions}</span>
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 pt-4 border-t border-[#1c1c1c]">
                <div className="p-3 bg-gold-400/10 border border-gold-400/20 text-gold-400 rounded-2xl">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-400">{t.contact.phone_title}</h4>
                  <a href={`tel:${BUSINESS_CONFIG.phone_raw}`} className="text-lg font-bold text-white hover:text-gold-400 block mt-1">
                    {BUSINESS_CONFIG.phone}
                  </a>
                  <div className="flex gap-3 mt-3">
                    <a
                      href={`tel:${BUSINESS_CONFIG.phone_raw}`}
                      className="px-4 py-2 bg-[#1c1c1c] hover:bg-gold-400 text-neutral-200 hover:text-black font-bold text-xs rounded-xl border border-[#2c2c2c] transition"
                    >
                      {t.contact.call_now}
                    </a>
                    <a
                      href={BUSINESS_CONFIG.whatsapp_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] font-bold text-xs rounded-xl border border-[#25D366]/40 transition flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 pt-4 border-t border-[#1c1c1c]">
                <div className="p-3 bg-gold-400/10 border border-gold-400/20 text-gold-400 rounded-2xl">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-400">{t.contact.hours_title}</h4>
                  <div className="mt-2 space-y-1.5 text-xs">
                    <div className="flex justify-between text-neutral-300">
                      <span>{lang === 'es' ? 'Lunes – Sábado' : 'Monday – Saturday'}:</span>
                      <span className="font-bold text-white">9:30 AM – 7:30 PM</span>
                    </div>
                    <div className="flex justify-between text-neutral-300">
                      <span>{lang === 'es' ? 'Domingo' : 'Sunday'}:</span>
                      <span className="font-bold text-white">10:00 AM – 4:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Quick Contact Form */}
            <div className="p-6 bg-[#121212] border border-[#242424] rounded-3xl">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
                {lang === 'es' ? 'Envíanos un Mensaje Directo' : 'Send Quick Inquiry'}
              </h4>
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder={t.booking.your_name}
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="bg-[#0a0a0a] border border-[#282828] rounded-xl px-3.5 py-2.5 text-white text-xs focus:border-gold-400 focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder={t.booking.your_phone}
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-[#0a0a0a] border border-[#282828] rounded-xl px-3.5 py-2.5 text-white text-xs focus:border-gold-400 focus:outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  required
                  placeholder={lang === 'es' ? 'Escribe tu consulta o petición especial...' : 'Your message or special request...'}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#0a0a0a] border border-[#282828] rounded-xl px-3.5 py-2.5 text-white text-xs focus:border-gold-400 focus:outline-none resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 gold-gradient text-black font-bold text-xs uppercase tracking-wider rounded-xl shadow transition flex items-center justify-center gap-2"
                >
                  {formSent ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>{lang === 'es' ? '¡Mensaje Enviado!' : 'Message Sent!'}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>{lang === 'es' ? 'Enviar Consulta' : 'Send Inquiry'}</span>
                    </>
                  )}
                </button>
              </form>
            </div>

          </div>

          {/* Right Map View */}
          <div className="bg-[#121212] border border-[#242424] rounded-3xl overflow-hidden shadow-2xl flex flex-col h-full min-h-[420px]">
            <div className="p-4 bg-[#161616] border-b border-[#222] flex items-center justify-between">
              <span className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold-400" />
                4705 Walmsley Blvd · Richmond, VA 23234
              </span>
              <a
                href={BUSINESS_CONFIG.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-gold-400 font-bold hover:underline"
              >
                Open Maps ↗
              </a>
            </div>

            <div className="flex-1 w-full relative">
              <iframe
                title="Salon Location Map"
                src="https://maps.google.com/maps?q=4705%20Walmsley%20Blvd,%20Richmond,%20VA%2023234&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 filter grayscale contrast-125 opacity-85 hover:grayscale-0 hover:opacity-100 transition-all duration-300 min-h-[380px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
