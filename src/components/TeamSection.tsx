import React from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { Professional } from '../types';
import { Star, Scissors, Calendar, Instagram, Award } from 'lucide-react';

interface TeamSectionProps {
  lang: Language;
  professionals: Professional[];
  onSelectProfessionalForBooking: (profId: string) => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({
  lang,
  professionals,
  onSelectProfessionalForBooking
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="team" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#070707] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-xs font-semibold tracking-widest uppercase mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>{t.team.title}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-serif tracking-tight">
            {lang === 'es' ? 'Artistas del Corte y Estilismo' : 'The Master Stylists & Barbers'}
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base font-normal">
            {t.team.subtitle}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {professionals.map(prof => (
            <div
              key={prof.id}
              className="group bg-[#121212] border border-[#222] hover:border-gold-400/50 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 shadow-xl flex flex-col justify-between"
            >
              {/* Photo & Header */}
              <div>
                <div className="relative h-72 w-full overflow-hidden bg-[#181818]">
                  <img
                    src={prof.photo}
                    alt={prof.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
                  
                  {/* Rating Tag */}
                  <div className="absolute bottom-3 left-3 bg-[#0d0d0d]/80 backdrop-blur-md border border-[#262626] rounded-full px-3 py-1 flex items-center gap-1.5 text-xs text-white">
                    <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                    <span className="font-bold">{prof.rating}</span>
                    <span className="text-neutral-500">({prof.review_count})</span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-white group-hover:text-gold-400 transition-colors">
                    {prof.name}
                  </h3>
                  <p className="text-xs text-gold-400 font-medium uppercase tracking-wider mt-0.5">
                    {lang === 'es' ? prof.title_es : prof.title}
                  </p>

                  <p className="mt-3 text-xs text-neutral-400 line-clamp-3 leading-relaxed">
                    {lang === 'es' ? prof.bio_es : prof.bio}
                  </p>

                  {/* Specialties Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {prof.specialties.map(spec => (
                      <span
                        key={spec}
                        className="text-[10px] bg-[#1a1a1a] text-neutral-300 border border-[#262626] px-2.5 py-0.5 rounded-full"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => onSelectProfessionalForBooking(prof.id)}
                  className="w-full py-2.5 rounded-xl bg-gold-400 hover:bg-gold-500 text-black font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-gold-400/10"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{t.team.book_with} {prof.name}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
