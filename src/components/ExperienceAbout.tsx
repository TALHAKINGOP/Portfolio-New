import React from 'react';
import { TALHA_INFO, DESIGN_STACK } from '../data/portfolioData';

export const ExperienceAbout: React.FC = () => {
  return (
    <section id="about" className="w-full py-16 sm:py-24 bg-white text-black overflow-hidden select-none border-b border-[#e5e5e5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Portrait & Clean Studio Specs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden border border-[#e5e5e5] bg-[#f5f5f5] relative">
              <img
                src={TALHA_INFO.avatar}
                alt="Talha Zain"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://framerusercontent.com/images/wXZwsEcvH3BmFvs4Xqi4XISftbY.png";
                }}
              />
            </div>

            {/* Clean Typographic Metadata Table */}
            <div className="max-w-sm divide-y divide-[#e5e5e5] border-y border-[#e5e5e5] text-xs sm:text-sm font-inter">
              <div className="py-3 flex items-center justify-between">
                <span className="text-[#737373]">Location</span>
                <span className="font-medium text-black">Pakistan</span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-[#737373]">Experience</span>
                <span className="font-medium text-black">4+ Years</span>
              </div>
              <div className="py-3 flex items-center justify-between">
                <span className="text-[#737373]">Focus</span>
                <span className="font-medium text-black">Branding, Thumbnails, Motion</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Software Index */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="font-host-grotesk text-xs uppercase tracking-widest text-[#737373] font-medium block mb-2">
                About
              </span>
              <h2 className="font-big-shoulders text-5xl sm:text-6xl md:text-7xl font-black uppercase text-black tracking-tight leading-none">
                TALHA ZAIN
              </h2>
            </div>

            <div className="space-y-4 font-inter text-sm sm:text-base text-[#444] leading-relaxed max-w-2xl">
              <p>
                I am a graphic designer based in Pakistan with over four years of hands-on experience building brand identities, YouTube packaging, social media systems, and performance video ads.
              </p>
              <p className="text-[#666]">
                Whether you need a complete A-Z logo and visual guideline for a new brand, recurring monthly social media assets, or fast-paced hypermotion ads with voiceover, every deliverable is built clean and organized with source files ready for production.
              </p>
            </div>

            {/* Architectural Software Grid (No pill clouds) */}
            <div className="pt-6 border-t border-[#e5e5e5]">
              <span className="font-host-grotesk text-xs uppercase tracking-widest text-[#737373] font-medium block mb-4">
                Primary Tools
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 border border-[#e5e5e5] rounded-2xl overflow-hidden bg-white">
                {DESIGN_STACK.map((tool, idx) => (
                  <div
                    key={idx}
                    className="p-4 border-b border-r border-[#e5e5e5] flex flex-col justify-between gap-2 bg-white hover:bg-[#fafafa] transition-colors"
                  >
                    <span className="text-[11px] font-host-grotesk text-[#999] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm font-host-grotesk font-semibold text-black">
                      {tool}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
