import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { TALHA_INFO } from '../data/portfolioData';
import { useCountry } from '../context/CountryContext';
import { formatDualPrice } from '../data/pricingData';

interface HeroAvatarProps {
  onExploreClick?: () => void;
  onContactClick?: () => void;
}

export const HeroAvatar: React.FC<HeroAvatarProps> = ({
  onExploreClick,
  onContactClick
}) => {
  // Toggles between GRAPHICS/DESIGNER and TALHA/ZAIN every 3 seconds
  const [isTalhaZain, setIsTalhaZain] = useState(false);
  const { country, rates } = useCountry();

  const startingThumbPrice = formatDualPrice(
    { pkrMin: 500, usdMin: 5 },
    country,
    rates
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTalhaZain((prev) => !prev);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-6xl mx-auto flex flex-col items-center justify-center text-center select-none pt-4 sm:pt-8 pb-8 sm:pb-12 px-2 sm:px-4">
      {/* Understated Studio Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="text-xs sm:text-sm font-host-grotesk text-[#666] font-medium tracking-wide mb-4 sm:mb-6"
      >
        Talha Zain &mdash; Pakistan
      </motion.div>

      {/* Monumental Hero Headline with Center 3D Avatar */}
      <div className="relative w-full flex items-center justify-center gap-1.5 sm:gap-4 md:gap-8 my-1 sm:my-2 overflow-hidden">
        {/* Left Word: GRAPHICS / TALHA */}
        <div className="flex-1 text-right overflow-hidden h-[11vw] sm:h-[13vw] md:h-[140px] flex items-center justify-end">
          <AnimatePresence mode="wait">
            {!isTalhaZain ? (
              <motion.h1
                key="word-graphics"
                initial={{ y: 60, opacity: 0, rotateX: -60 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                exit={{ y: -60, opacity: 0, rotateX: 60 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-big-shoulders text-[11vw] sm:text-[13vw] md:text-[130px] font-black uppercase tracking-tight text-black leading-none whitespace-nowrap"
              >
                GRAPHICS
              </motion.h1>
            ) : (
              <motion.h1
                key="word-talha"
                initial={{ y: 60, opacity: 0, rotateX: -60 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                exit={{ y: -60, opacity: 0, rotateX: 60 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-big-shoulders text-[11vw] sm:text-[13vw] md:text-[130px] font-black uppercase tracking-tight text-[#00bdf1] leading-none whitespace-nowrap"
              >
                TALHA
              </motion.h1>
            )}
          </AnimatePresence>
        </div>

        {/* Center 3D Avatar */}
        <motion.div
          animate={{
            y: [0, -5, 0],
            scale: isTalhaZain ? [1, 1.04, 1] : 1
          }}
          transition={{
            y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            scale: { duration: 0.4 }
          }}
          className="relative flex-shrink-0 z-20 group"
        >
          <div className="w-16 h-20 sm:w-28 sm:h-32 md:w-36 md:h-44 rounded-xl sm:rounded-3xl overflow-hidden border border-[#e5e5e5] bg-[#f5f5f5] shadow-lg relative">
            <img
              src={TALHA_INFO.avatar}
              alt="Talha Zain Avatar"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://framerusercontent.com/images/wXZwsEcvH3BmFvs4Xqi4XISftbY.png";
              }}
            />
          </div>
        </motion.div>

        {/* Right Word: DESIGNER / ZAIN */}
        <div className="flex-1 text-left overflow-hidden h-[11vw] sm:h-[13vw] md:h-[140px] flex items-center justify-start">
          <AnimatePresence mode="wait">
            {!isTalhaZain ? (
              <motion.h1
                key="word-designer"
                initial={{ y: 60, opacity: 0, rotateX: -60 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                exit={{ y: -60, opacity: 0, rotateX: 60 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-big-shoulders text-[11vw] sm:text-[13vw] md:text-[130px] font-black uppercase tracking-tight text-black leading-none whitespace-nowrap"
              >
                DESIGNER
              </motion.h1>
            ) : (
              <motion.h1
                key="word-zain"
                initial={{ y: 60, opacity: 0, rotateX: -60 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                exit={{ y: -60, opacity: 0, rotateX: 60 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-big-shoulders text-[11vw] sm:text-[13vw] md:text-[130px] font-black uppercase tracking-tight text-[#00bdf1] leading-none whitespace-nowrap"
              >
                ZAIN
              </motion.h1>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Clean Bio Lead */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.6 }}
        className="max-w-xl text-center text-sm sm:text-base text-[#525252] font-inter font-normal leading-relaxed mt-5 sm:mt-7 px-3"
      >
        Visual identities, high-CTR YouTube thumbnails, social systems, and hypermotion ads crafted for founders and creators.
      </motion.p>

      {/* Clean Studio Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-7 sm:mt-8 w-full sm:w-auto px-4"
      >
        <button
          onClick={onExploreClick}
          className="w-full sm:w-auto bg-black text-white font-host-grotesk font-semibold text-sm px-7 py-3 rounded-full hover:bg-[#00bdf1] hover:text-black transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
        >
          <span>View Projects</span>
          <ArrowDown className="w-4 h-4" />
        </button>

        <button
          onClick={onContactClick}
          className="w-full sm:w-auto bg-white border border-[#d4d4d4] text-black font-host-grotesk font-semibold text-sm px-7 py-3 rounded-full hover:border-black transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
        >
          <span>Pricing from {startingThumbPrice.displayPrice}</span>
          <ArrowUpRight className="w-4 h-4 text-[#737373]" />
        </button>
      </motion.div>
    </div>
  );
};
