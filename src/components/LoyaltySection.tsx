import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../config/translations';
import { LoyaltyReward } from '../types';
import { Award, Gift, Share2, Check, Sparkles, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

interface LoyaltySectionProps {
  lang: Language;
  rewards: LoyaltyReward[];
  userPoints?: number;
}

export const LoyaltySection: React.FC<LoyaltySectionProps> = ({
  lang,
  rewards,
  userPoints = 320
}) => {
  const [copied, setCopied] = useState(false);
  const [redeemedRewardId, setRedeemedRewardId] = useState<string | null>(null);
  const t = TRANSLATIONS[lang];

  const referralCode = 'UNIDEX-VIP77';
  const referralLink = `https://eloellaestetica.com/?ref=${referralCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleRedeem = (reward: LoyaltyReward) => {
    setRedeemedRewardId(reward.id);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    setTimeout(() => setRedeemedRewardId(null), 4000);
  };

  return (
    <section id="loyalty" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a] border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-400 text-xs font-semibold tracking-widest uppercase mb-3">
            <Gift className="w-3.5 h-3.5" />
            <span>{t.loyalty.title}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-serif tracking-tight">
            {lang === 'es' ? 'Beneficios Exclusivos y Puntos VIP' : 'The El o Ella VIP Experience'}
          </h2>
          <p className="mt-4 text-neutral-400 text-sm sm:text-base font-normal">
            {t.loyalty.subtitle}
          </p>
        </div>

        {/* Top Points Summary & Referral Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mb-14">
          
          {/* User Points Card */}
          <div className="p-8 bg-gradient-to-br from-[#181818] to-[#101010] border border-gold-400/30 rounded-3xl relative overflow-hidden shadow-xl flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-8 opacity-10 text-gold-400">
              <Star className="w-32 h-32 fill-current" />
            </div>

            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-gold-400 flex items-center gap-1.5 mb-2">
                <Sparkles className="w-4 h-4" />
                <span>{t.loyalty.points_balance}</span>
              </span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-5xl font-black text-white font-serif">{userPoints}</span>
                <span className="text-sm font-bold text-neutral-400 uppercase tracking-wider">{t.loyalty.points}</span>
              </div>
              <p className="text-xs text-neutral-400 mt-3 leading-relaxed">
                {lang === 'es' ? 'Ganas 1 punto por cada $1 en servicios y productos. Los puntos nunca caducan.' : 'Earn 1 point per $1 spent on appointments and styling items. Points never expire.'}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#262626] flex items-center justify-between text-xs font-semibold text-neutral-300">
              <span>{lang === 'es' ? 'Nivel de Membresía:' : 'VIP Level:'}</span>
              <span className="px-3 py-1 bg-gold-400/20 text-gold-400 border border-gold-400/40 rounded-full font-bold uppercase">
                Gold Tier
              </span>
            </div>
          </div>

          {/* Referral Card */}
          <div className="lg:col-span-2 p-8 bg-[#141414] border border-[#262626] rounded-3xl flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-gold-400 uppercase tracking-wider mb-2">
                <Share2 className="w-4 h-4" />
                <span>{t.loyalty.referral_title}</span>
              </div>
              <h3 className="text-2xl font-bold text-white font-serif">
                {lang === 'es' ? 'Invita a tus Amigos a El o Ella' : 'Share the Master Grooming Standard'}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 mt-2 leading-relaxed max-w-xl">
                {t.loyalty.referral_desc}
              </p>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
              <div className="flex-1 w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl px-4 py-3 font-mono text-xs text-gold-400 flex items-center justify-between">
                <span>{referralLink}</span>
                <span className="text-[10px] bg-[#1c1c1c] text-neutral-400 px-2 py-0.5 rounded">Code: {referralCode}</span>
              </div>

              <button
                onClick={handleCopy}
                className="w-full sm:w-auto px-6 py-3 rounded-xl gold-gradient text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-gold-400/10 transition"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                <span>{copied ? t.loyalty.code_copied : t.loyalty.copy_code}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Rewards Grid */}
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Award className="w-5 h-5 text-gold-400" />
          <span>{t.loyalty.rewards_title}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rewards.map(reward => {
            const canRedeem = userPoints >= reward.points_required;
            const isRedeemed = redeemedRewardId === reward.id;

            return (
              <div
                key={reward.id}
                className="p-6 bg-[#121212] border border-[#242424] hover:border-gold-400/40 rounded-2xl transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-black text-gold-400 font-mono bg-gold-400/10 px-3 py-1 rounded-full border border-gold-400/20">
                      {reward.points_required} {t.loyalty.points}
                    </span>
                    <Gift className="w-4 h-4 text-neutral-500" />
                  </div>

                  <h4 className="text-base font-bold text-white">
                    {lang === 'es' ? reward.title_es : reward.title}
                  </h4>

                  <p className="mt-2 text-xs text-neutral-400 leading-relaxed">
                    {lang === 'es' ? reward.description_es : reward.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1c1c1c]">
                  <button
                    disabled={!canRedeem || isRedeemed}
                    onClick={() => handleRedeem(reward)}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5 ${
                      isRedeemed
                        ? 'bg-emerald-600 text-white'
                        : canRedeem
                        ? 'bg-gold-400 hover:bg-gold-500 text-black shadow-md'
                        : 'bg-[#181818] text-neutral-600 border border-[#222] cursor-not-allowed'
                    }`}
                  >
                    {isRedeemed ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{lang === 'es' ? '¡Canjeado en tu Cuenta!' : 'Redeemed to Account!'}</span>
                      </>
                    ) : (
                      <span>{canRedeem ? t.loyalty.redeem : `${reward.points_required - userPoints} more points needed`}</span>
                    )}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
