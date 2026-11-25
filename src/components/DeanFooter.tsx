import React from 'react';
import { ArrowUp, ArrowUpRight, MessageSquare, Shield } from 'lucide-react';
import { TALHA_INFO } from '../data/portfolioData';

interface DeanFooterProps {
  onOpenChat: () => void;
  onOpenAdmin?: () => void;
}

export const DeanFooter: React.FC<DeanFooterProps> = ({ onOpenChat, onOpenAdmin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#fafafa] border-t border-[#e5e5e5] pt-14 pb-10 px-4 sm:px-8 select-none text-black">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Giant Callout Banner matching Dean vibe */}
        <div className="p-6 sm:p-10 rounded-3xl bg-white border border-[#e5e5e5] corner-crosshairs flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#00bdf1] font-bold block mb-1">
              READY TO SCALE YOUR VISUALS?
            </span>
            <h2 className="font-big-shoulders text-3xl sm:text-5xl md:text-6xl font-black uppercase text-black tracking-tight leading-none">
              START YOUR PROJECT TODAY
            </h2>
            <p className="font-inter text-xs sm:text-sm text-[#666] mt-2">
              Available for full branding sprints, monthly social packages, and hypermotion ads.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenChat}
              className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-black text-white font-host-grotesk font-black text-xs sm:text-sm uppercase hover:bg-[#00bdf1] hover:text-black transition-all transform hover:scale-105 cursor-pointer flex items-center gap-2 shadow-lg"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Order on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Footer Meta Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-[#e5e5e5] text-xs font-mono text-[#666]">
          <div>
            <span className="text-black font-bold block uppercase mb-1">Talha Zain</span>
            <p className="text-[11px] leading-relaxed text-[#777]">
              Graphic Designer based in Pakistan. Specializing in high-converting visual branding, thumbnails, and hypermotion ads.
            </p>
          </div>

          <div>
            <span className="text-black font-bold block uppercase mb-1">Direct Contact</span>
            <a href={`mailto:${TALHA_INFO.email}`} className="text-black hover:text-[#00bdf1] transition-colors block font-semibold truncate">
              {TALHA_INFO.email}
            </a>
            <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">
              WhatsApp: {TALHA_INFO.whatsappNumber}
            </span>
          </div>

          <div>
            <span className="text-black font-bold block uppercase mb-1">Quick Links</span>
            <div className="flex flex-col gap-1 text-[#666]">
              <a href="#projects" className="hover:text-black transition-colors">Portfolio Projects</a>
              <a href="#services" className="hover:text-black transition-colors">Services &amp; Ticker</a>
              <a href="#process" className="hover:text-black transition-colors">04-Step Process</a>
              <a href="#packages" className="hover:text-black transition-colors">Packages (From 11,999 PKR)</a>
              <a href="#about" className="hover:text-black transition-colors">About &amp; Stack</a>
            </div>
          </div>

          <div>
            <span className="text-black font-bold block uppercase mb-1">Social Platforms</span>
            <div className="flex flex-col gap-1 text-[#666]">
              <a href={TALHA_INFO.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-black">Instagram</a>
              <a href={TALHA_INFO.socials.behance} target="_blank" rel="noreferrer" className="hover:text-black">Behance</a>
              <a href={TALHA_INFO.socials.youtube} target="_blank" rel="noreferrer" className="hover:text-black">YouTube</a>
              <a href={TALHA_INFO.socials.whatsapp} target="_blank" rel="noreferrer" className="text-emerald-600 font-bold hover:text-emerald-700">WhatsApp Chat &rarr;</a>
            </div>
          </div>
        </div>

        {/* Copyright & Scroll Top & Admin Trigger */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#888]">
          <div className="flex items-center gap-3">
            <span>&copy; 2026 TALHA ZAIN &bull; ALL RIGHTS RESERVED &bull; PAKISTAN</span>
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1 text-[10px] text-black bg-[#f0f0f0] hover:bg-black hover:text-white px-2 py-0.5 rounded border border-[#ddd] transition-colors cursor-pointer"
                title="Open Admin Dashboard"
              >
                <Shield className="w-2.5 h-2.5" />
                <span>Admin CMS</span>
              </button>
            )}
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-black hover:text-[#00bdf1] transition-colors cursor-pointer group font-semibold"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
