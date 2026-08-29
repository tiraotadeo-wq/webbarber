import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { GalleryItem } from '../types';
import { Sparkles, Heart, Eye, X, ChevronRight } from 'lucide-react';

interface GallerySectionProps {
  lang: Language;
  gallery: GalleryItem[];
}

export const GallerySection: React.FC<GallerySectionProps> = ({ lang, gallery }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const t = TRANSLATIONS[lang];

  const categories = [
    { key: 'all', label: t.gallery.categories.all },
    { key: 'fades', label: t.gallery.categories.fades },
    { key: 'beards', label: t.gallery.categories.beards },
    { key: 'haircuts', label: t.gallery.categories.haircuts },
    { key: 'beauty', label: t.gallery.categories.beauty },
    { key: 'before_after', label: t.gallery.categories.before_after }
  ];

  const filteredGallery = activeCategory === 'all'
    ? gallery
    : gallery.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-xs font-semibold tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.gallery.title}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-serif tracking-tight">
            {lang === 'es' ? 'Transformaciones y Perfilados Reales' : 'Real Transformations & Portfolios'}
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base font-normal">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeCategory === cat.key
                  ? 'bg-gold-400 text-black shadow-lg shadow-gold-400/20'
                  : 'bg-[#141414] hover:bg-[#1f1f1f] text-neutral-300 border border-[#262626]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map(item => (
            <div
              key={item.id}
              onClick={() => setActiveLightboxItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-[#141414] border border-[#242424] hover:border-gold-400/50 cursor-pointer transition-all duration-300 hover:-translate-y-1.5 shadow-xl"
            >
              {/* Image */}
              <div className="relative h-80 w-full overflow-hidden">
                <img
                  src={item.image_url}
                  alt={lang === 'es' ? item.title_es : item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {item.category === 'before_after' && (
                  <div className="absolute top-3 left-3 bg-gold-400 text-black text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow">
                    Before / After
                  </div>
                )}

                {/* Overlay Content */}
                <div className="absolute bottom-0 left-0 w-full p-5 flex items-end justify-between">
                  <div>
                    <h4 className="text-base font-bold text-white group-hover:text-gold-400 transition-colors">
                      {lang === 'es' ? item.title_es : item.title}
                    </h4>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {item.tags.map(tag => (
                        <span key={tag} className="text-[10px] bg-black/60 backdrop-blur-md text-neutral-300 px-2 py-0.5 rounded-md">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-full bg-black/50 backdrop-blur-md border border-[#333] text-neutral-300 group-hover:text-gold-400 transition">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
          <div className="relative max-w-3xl w-full bg-[#121212] border border-[#2a2a2a] rounded-3xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setActiveLightboxItem(null)}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/70 hover:bg-black text-neutral-300 hover:text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* If Before/After, show interactive slider */}
            {activeLightboxItem.before_image_url ? (
              <div className="relative h-96 sm:h-[480px] w-full overflow-hidden select-none">
                <img
                  src={activeLightboxItem.image_url}
                  alt="After"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 overflow-hidden border-r-2 border-gold-400"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src={activeLightboxItem.before_image_url}
                    alt="Before"
                    className="absolute inset-0 w-full h-full object-cover max-w-none"
                    style={{ width: '100%', height: '100%' }}
                  />
                  <span className="absolute top-4 left-4 bg-black/70 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                    BEFORE
                  </span>
                </div>
                <span className="absolute top-4 right-14 bg-gold-400 text-black text-xs font-bold px-2.5 py-1 rounded-full">
                  AFTER
                </span>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={e => setSliderPosition(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                />
              </div>
            ) : (
              <div className="relative h-96 sm:h-[480px] w-full bg-black">
                <img
                  src={activeLightboxItem.image_url}
                  alt={activeLightboxItem.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 bg-[#141414] border-t border-[#222]">
              <h3 className="text-xl font-bold text-white">
                {lang === 'es' ? activeLightboxItem.title_es : activeLightboxItem.title}
              </h3>
              <div className="flex flex-wrap gap-2 mt-3">
                {activeLightboxItem.tags.map(tag => (
                  <span key={tag} className="text-xs bg-[#1f1f1f] text-gold-400 px-3 py-1 rounded-full border border-[#2a2a2a]">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
