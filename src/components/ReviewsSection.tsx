import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { Review } from '../types';
import { db } from '../lib/database/db';
import { Star, CheckCircle2, MessageSquare, Plus, X } from 'lucide-react';

interface ReviewsSectionProps {
  lang: Language;
  reviews: Review[];
  onReviewAdded: () => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  lang,
  reviews,
  onReviewAdded
}) => {
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [professionalName, setProfessionalName] = useState('Gustavo');
  const t = TRANSLATIONS[lang];

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName || !comment) return;

    db.addReview({
      name: authorName,
      author_name: authorName,
      rating,
      comment,
      professional_name: professionalName,
      service_name: 'Master Haircut & Hot Towel',
      featured: false,
      verified_client: true
    });

    setShowReviewModal(false);
    setAuthorName('');
    setComment('');
    onReviewAdded();
  };

  return (
    <section id="reviews" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#070707] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-xs font-semibold tracking-widest uppercase mb-3">
              <Star className="w-3.5 h-3.5 fill-gold-400" />
              <span>{t.reviews.title}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-serif tracking-tight">
              {lang === 'es' ? 'Experiencias de Nuestros Clientes' : 'Verified Client Testimonials'}
            </h2>
            <p className="mt-3 text-neutral-400 text-sm sm:text-base font-normal">
              {t.reviews.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowReviewModal(true)}
              className="px-6 py-3.5 rounded-2xl bg-[#181818] hover:bg-[#222222] border border-[#2a2a2a] text-neutral-200 hover:text-gold-400 font-bold text-xs uppercase tracking-wider transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>{t.reviews.leave_review}</span>
            </button>
            <a
              href="https://google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-2xl gold-gradient text-black font-extrabold text-xs uppercase tracking-wider transition flex items-center gap-2 shadow-lg shadow-gold-400/15"
            >
              <span>{t.reviews.view_google}</span>
            </a>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map(review => (
            <div
              key={review.id}
              className="p-6 bg-[#121212] border border-[#222] hover:border-gold-400/40 rounded-2xl transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-gold-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-neutral-500 font-mono">{review.date}</span>
                </div>

                <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#1c1c1c] flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <span>{review.name || review.author_name}</span>
                    {(review.verified || review.verified_client) && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    )}
                  </h4>
                  <p className="text-[11px] text-neutral-400 mt-0.5">
                    {review.service_name} {review.professional_name ? `• ${review.professional_name}` : ''}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Leave Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#141414] border border-[#282828] rounded-3xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">
                {t.reviews.leave_review}
              </h3>
              <button onClick={() => setShowReviewModal(false)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase mb-1">{t.booking.your_name} *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Samuel Ortiz"
                  value={authorName}
                  onChange={e => setAuthorName(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl px-4 py-2.5 text-white text-sm focus:border-gold-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase mb-1">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className={`p-2 rounded-xl border ${rating >= star ? 'bg-gold-400/20 border-gold-400 text-gold-400' : 'bg-[#1a1a1a] border-[#2a2a2a] text-neutral-500'}`}
                    >
                      <Star className="w-5 h-5 fill-current" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase mb-1">Stylist / Barber</label>
                <select
                  value={professionalName}
                  onChange={e => setProfessionalName(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl px-4 py-2.5 text-white text-sm focus:border-gold-400 focus:outline-none"
                >
                  <option>Gustavo (Master Barber)</option>
                  <option>Yari (Lead Stylist)</option>
                  <option>Carlos (Master Barber)</option>
                  <option>Elena (Aesthetician)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase mb-1">Review *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Share your experience at El o Ella..."
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl px-4 py-2.5 text-white text-sm focus:border-gold-400 focus:outline-none resize-none"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="flex-1 py-2.5 bg-[#1f1f1f] text-neutral-300 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 gold-gradient text-black font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-lg"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
