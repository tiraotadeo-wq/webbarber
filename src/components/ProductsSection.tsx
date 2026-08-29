import React from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { Product } from '../types';
import { ShoppingBag, Sparkles, Check, AlertTriangle } from 'lucide-react';

interface ProductsSectionProps {
  lang: Language;
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  lang,
  products,
  onAddToCart
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="products" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#070707] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-xs font-semibold tracking-widest uppercase mb-3">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{t.products.title}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-serif tracking-tight">
            {lang === 'es' ? 'Productos y Pomadas Profesionales' : 'Master Grade Styling & Care'}
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base font-normal">
            {t.products.subtitle}
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {products.map(product => (
            <div
              key={product.id}
              className="group bg-[#121212] border border-[#222] hover:border-gold-400/40 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Product Image */}
                <div className="relative h-60 w-full overflow-hidden bg-[#181818]">
                  <img
                    src={product.images[0]}
                    alt={lang === 'es' ? product.name_es : product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {product.featured && (
                    <span className="absolute top-3 left-3 bg-gold-400 text-black text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow">
                      Staff Pick
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xl font-black text-white font-serif">${product.price}</span>
                    <span className="text-[11px] text-neutral-500 font-mono">{product.sku}</span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-gold-400 transition-colors">
                    {lang === 'es' ? product.name_es : product.name}
                  </h3>

                  <p className="mt-2 text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                    {lang === 'es' ? product.description_es : product.description}
                  </p>

                  {/* Stock status */}
                  <div className="mt-3 text-[11px]">
                    {product.inventory <= 0 ? (
                      <span className="text-rose-400 flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        {t.products.out_of_stock}
                      </span>
                    ) : product.inventory <= product.low_stock_threshold ? (
                      <span className="text-amber-400 font-medium">
                        {t.products.low_stock} ({product.inventory} left)
                      </span>
                    ) : (
                      <span className="text-emerald-400 font-medium flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        {t.products.in_stock}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="p-5 pt-0">
                <button
                  disabled={product.inventory <= 0}
                  onClick={() => onAddToCart(product)}
                  className="w-full py-2.5 rounded-xl bg-[#1c1c1c] hover:bg-gold-400 text-neutral-200 hover:text-black font-bold text-xs uppercase tracking-wider border border-[#2c2c2c] hover:border-gold-400 transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed shadow-md"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{t.products.add_to_cart}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
