import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, Volume2, VolumeX, Sparkles, MessageSquare, ArrowUpRight, Flame } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface VideoPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  project?: ProjectItem | null;
  onOrderWhatsApp: (subject: string) => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  isOpen,
  onClose,
  project,
  onOrderWhatsApp
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(35);

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1.5));
    }, 100);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const title = project?.title || 'Advertisement & Hypermotion Ad';
  const metric = project?.metric || '4.8x ROAS Boost';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md select-none text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-[#121318] border border-white/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-black/70 hover:bg-white hover:text-black flex items-center justify-center transition-colors cursor-pointer border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: 9:16 Kinetic Video Reel Container */}
          <div className="relative w-full md:w-[380px] aspect-[9/14] sm:aspect-[9/16] bg-black flex-shrink-0 flex items-center justify-center overflow-hidden group">
            {/* Background mockup image with zoom animation simulating kinetic cuts */}
            <motion.img
              src={project?.image || 'https://framerusercontent.com/images/DvjpjfLraHtVVqkGOuUZGd0Jp4.jpg'}
              alt={title}
              animate={{
                scale: isPlaying ? [1, 1.08, 1.02, 1.1, 1] : 1,
                filter: isPlaying ? ['contrast(1.05)', 'contrast(1.2)', 'contrast(1.05)'] : 'contrast(1)'
              }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="w-full h-full object-cover filter contrast-[1.1]"
            />

            {/* Dark vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 pointer-events-none" />

            {/* Top Kinetic Badges */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/90 text-white font-mono text-[10px] font-black uppercase tracking-wider shadow-lg">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                LIVE HYPERMOTION
              </span>
              <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white font-mono text-[10px] font-bold">
                0.3s Hook
              </span>
            </div>

            {/* Simulated Dynamic Kinetic Captions */}
            <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 text-center pointer-events-none space-y-1">
              <motion.div
                animate={{ scale: [0.95, 1.05, 0.95], y: [-2, 2, -2] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="font-big-shoulders text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#00bdf1] drop-shadow-[0_4px_12px_rgba(0,189,241,0.8)]"
              >
                10X YOUR CTR
              </motion.div>
              <div className="text-[11px] font-host-grotesk font-bold uppercase tracking-widest text-white/90 bg-black/60 py-0.5 px-2 rounded inline-block backdrop-blur-sm">
                Studio Voiceover &bull; Sound FX
              </div>
            </div>

            {/* Video Controls Overlay */}
            <div className="absolute bottom-4 inset-x-4 flex flex-col gap-2">
              {/* Progress Bar */}
              <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                <div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-[#00bdf1] to-emerald-400 rounded-full transition-all duration-100"
                />
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-white/80">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-1.5 rounded-full bg-white/10 hover:bg-white hover:text-black transition-colors"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  </button>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-1.5 rounded-full bg-white/10 hover:bg-white hover:text-black transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
                  </button>
                  <span>{isMuted ? 'Muted' : 'Audio ON'}</span>
                </div>
                <span>00:{String(Math.floor((progress / 100) * 15)).padStart(2, '0')} / 00:15</span>
              </div>
            </div>
          </div>

          {/* Right: Detailed Specification & Direct Order CTA */}
          <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00bdf1] animate-pulse" />
                <span className="font-mono text-xs text-[#00bdf1] font-bold uppercase tracking-wider">
                  Hypermotion Advertisement &bull; Viral Funnel
                </span>
              </div>

              <h3 className="font-big-shoulders text-3xl sm:text-5xl font-black uppercase text-white leading-tight">
                {title}
              </h3>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" />
                  {metric}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs font-mono">
                  CapCut &bull; After Effects
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs font-mono">
                  TikTok &bull; Reels &bull; Shorts
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#aaa] font-inter leading-relaxed">
                Engineered specifically for high-conversion organic and paid funnels. We blend 0.3s kinetic hooks, dynamic 3D typography, synchronized sound effects (SFX), and studio voiceovers to eliminate viewer drop-off.
              </p>

              {/* What's included checklist */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <span className="text-[11px] font-mono uppercase text-[#777] block font-bold">
                  Included in Hypermotion Ads Package:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#ddd]">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#00bdf1]" />
                    <span>0.3s Hook Animation</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#00bdf1]" />
                    <span>Studio AI / Human Voiceover</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#00bdf1]" />
                    <span>Kinetic Sound FX (Whooshes, Risers)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#00bdf1]" />
                    <span>Vertical 9:16 + Horizontal 16:9</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  onClose();
                  onOrderWhatsApp(`Hypermotion Ad - ${title}`);
                }}
                className="flex-1 py-3 px-6 rounded-2xl bg-[#00bdf1] text-black font-host-grotesk font-black text-xs sm:text-sm uppercase tracking-wide hover:bg-white transition-all transform hover:scale-[1.02] shadow-xl shadow-[#00bdf1]/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Order Hypermotion Ad on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={onClose}
                className="py-3 px-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-host-grotesk font-bold uppercase text-white transition-colors cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
