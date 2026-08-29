import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { Service, ServiceCategory, Professional } from '../types';
import { Clock, Scissors, Sparkles, Check, ChevronRight } from 'lucide-react';

interface ServicesSectionProps {
  lang: Language;
  services: Service[];
  professionals: Professional[];
  onSelectServiceForBooking: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  services,
  professionals,
  onSelectServiceForBooking
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const t = TRANSLATIONS[lang];

  const categories: { key: string; label: string }[] = [
    { key: 'all', label: t.services.categories.all },
    { key: 'barber', label: t.services.categories.barber },
    { key: 'hair', label: t.services.categories.hair },
    { key: 'beard', label: t.services.categories.beard },
    { key: 'beauty', label: t.services.categories.beauty },
    { key: 'packages', label: t.services.categories.packages },
    { key: 'kids', label: t.services.categories.kids }
  ];

  const filteredServices = activeCategory === 'all'
    ? services.filter(s => s.active)
    : services.filter(s => s.active && s.category === activeCategory);

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-xs font-semibold tracking-widest uppercase mb-3">
            <Scissors className="w-3.5 h-3.5" />
            <span>{t.services.title}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-serif tracking-tight">
            {lang === 'es' ? 'Cortes y Estética de Alta Precisión' : 'Signature Hair & Barber Craft'}
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base font-normal">
            {t.services.subtitle}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeCategory === cat.key
                  ? 'bg-gold-400 text-black shadow-lg shadow-gold-400/20 scale-105'
                  : 'bg-[#141414] hover:bg-[#1f1f1f] text-neutral-300 border border-[#262626]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredServices.map(service => {
            const availableProfs = professionals.filter(p => service.available_professionals.includes(p.id));

            return (
              <div
                key={service.id}
                className="group relative bg-[#121212] border border-[#222222] hover:border-gold-400/40 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 shadow-xl flex flex-col justify-between"
              >
                {/* Featured Badge */}
                {service.featured && (
                  <div className="absolute top-4 right-4 z-10 bg-gold-400 text-black text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Popular</span>
                  </div>
                )}

                {/* Service Image Header */}
                <div className="relative h-48 w-full overflow-hidden bg-[#181818]">
                  <img
                    src={service.image}
                    alt={lang === 'es' ? service.name_es : service.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Price and Duration Header */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl sm:text-3xl font-black text-white font-serif">
                        ${service.price}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-neutral-400 bg-[#1a1a1a] px-3 py-1 rounded-full border border-[#2a2a2a]">
                        <Clock className="w-3.5 h-3.5 text-gold-400" />
                        <span>{service.duration} {t.services.duration}</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-gold-400 transition-colors">
                      {lang === 'es' ? service.name_es : service.name}
                    </h3>

                    <p className="mt-2.5 text-xs sm:text-sm text-neutral-400 line-clamp-3 leading-relaxed">
                      {lang === 'es' ? service.description_es : service.description}
                    </p>
                  </div>

                  {/* Available Staff & Booking Button */}
                  <div className="mt-6 pt-4 border-t border-[#1f1f1f]">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] uppercase tracking-wider text-neutral-500 font-semibold">
                        {lang === 'es' ? 'Maestros Disponibles' : 'Available Specialists'}
                      </span>
                      <div className="flex -space-x-2">
                        {availableProfs.map(prof => (
                          <img
                            key={prof.id}
                            src={prof.photo}
                            alt={prof.name}
                            title={prof.name}
                            className="w-7 h-7 rounded-full border-2 border-[#121212] object-cover"
                          />
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectServiceForBooking(service.id)}
                      className="w-full py-3 px-4 rounded-xl bg-[#1a1a1a] hover:bg-gold-400 text-neutral-200 hover:text-black font-bold text-xs uppercase tracking-wider border border-[#2a2a2a] hover:border-gold-400 transition-all flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-gold-400/10"
                    >
                      <span>{t.services.book_this}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
