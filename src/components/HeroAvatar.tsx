import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TALHA_INFO } from '../data/portfolioData';

interface HeroAvatarProps {
  onExploreClick?: () => void;
  onContactClick?: () => void;
}

export const HeroAvatar: React.FC<HeroAvatarProps> = ({
  onExploreClick,
  onContactClick
}) => {
  // State toggles between 'graphics-designer' and 'talha-zain' every 3 seconds!
  const [isTalhaZain, setIsTalhaZain] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsTalhaZain((prev) => !prev);
    }, 3000); // exactly 3 seconds as requested!

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-6xl mx-auto flex flex-col items-center justify-center text-center select-none pt-2 sm:pt-4 pb-8 sm:pb-12 px-2 sm:px-4">
      {/* 1. Top Greeting Pill (iPhone Liquid Glass style) */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 ios-glass px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-host-grotesk text-black shadow-xs mb-4 sm:mb-6 ring-1 ring-black/5"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="tracking-wide font-bold">Hi, I'm Talha</span>
      </motion.div>

      {/* 2. The Monumental Hero Headline with Avatar in Center (Mobile Optimized) */}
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

        {/* Center 3D Avatar with responsive scaling */}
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
          {/* Avatar Image Container with rounded corners & shadow */}
          <div className="w-16 h-20 sm:w-28 sm:h-32 md:w-36 md:h-44 rounded-xl sm:rounded-3xl overflow-hidden border border-[#ddd] bg-[#f5f5f5] shadow-xl relative">
            <img
              src={TALHA_INFO.avatar}
              alt="Talha Zain Avatar"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://framerusercontent.com/images/wXZwsEcvH3BmFvs4Xqi4XISftbY.png";
              }}
            />
            <div className="absolute inset-0 rounded-xl sm:rounded-3xl border border-black/5 pointer-events-none" />
          </div>

          {/* Status Badge below Avatar */}
          <div className="absolute -bottom-2 sm:-bottom-2.5 left-1/2 -translate-x-1/2 bg-black text-white px-2 sm:px-3 py-0.5 rounded-full text-[8px] sm:text-[10px] font-mono whitespace-nowrap shadow-md flex items-center gap-1 sm:gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
            <span>{isTalhaZain ? 'TALHA ZAIN' : 'PRO DESIGNER'}</span>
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

      {/* 3. Subtitle / Bio matching screenshot layout */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.6 }}
        className="max-w-2xl text-center text-xs sm:text-base md:text-lg text-[#555] font-inter font-normal leading-relaxed mt-4 sm:mt-6 px-3"
      >
        From <span className="text-black font-semibold">Pakistan</span>, I design fast, user-friendly websites, visual branding, viral thumbnails, and hypermotion ads for founders and freelancers looking to attract dream clients.
      </motion.p>

      {/* 4. Action Buttons with iPhone frosted glass styling */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.6 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8 w-full sm:w-auto px-4"
      >
        <button
          onClick={onExploreClick}
          className="w-full sm:w-auto bg-black text-white font-host-grotesk font-semibold text-xs sm:text-base px-7 py-3 rounded-full hover:bg-[#00bdf1] hover:text-black transition-all transform hover:scale-105 cursor-pointer shadow-lg"
        >
          View all projects &darr;
        </button>

        <button
          onClick={onContactClick}
          className="w-full sm:w-auto ios-glass text-black font-host-grotesk font-semibold text-xs sm:text-base px-6 py-3 rounded-full hover:border-black transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xs"
        >
          <span>Explore Packages</span>
          <span className="font-mono text-[10px] sm:text-xs text-emerald-800 bg-emerald-100/90 px-2.5 py-0.5 rounded-full border border-emerald-300 font-bold">
            From 11,999 PKR
          </span>
        </button>
      </motion.div>
    </div>
  );
};
