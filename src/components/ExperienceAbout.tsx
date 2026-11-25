import React from 'react';
import { MapPin, Heart, Layers } from 'lucide-react';
import { TALHA_INFO, DESIGN_STACK } from '../data/portfolioData';

export const ExperienceAbout: React.FC = () => {
  return (
    <section id="about" className="w-full py-16 sm:py-24 bg-white text-black overflow-hidden select-none border-b border-[#e5e5e5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="relative border border-[#e5e5e5] bg-[#fafafa] rounded-3xl p-8 sm:p-12 corner-crosshairs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Portrait & Badge */}
            <div className="lg:col-span-5 flex flex-col items-center text-center">
              <div className="w-40 h-48 sm:w-52 sm:h-64 rounded-3xl overflow-hidden border border-[#ddd] bg-white shadow-xl relative mb-6">
                <img
                  src={TALHA_INFO.avatar}
                  alt="Talha Zain"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://framerusercontent.com/images/wXZwsEcvH3BmFvs4Xqi4XISftbY.png";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-center">
                  <span className="font-big-shoulders text-2xl font-black text-white uppercase tracking-wider block">
                    {TALHA_INFO.name}
                  </span>
                  <span className="text-[11px] font-mono text-emerald-300 font-semibold">
                    Graphic Designer &bull; Pakistan
                  </span>
                </div>
              </div>

              {/* iPhone style Glass Pills matching user screenshot */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono ios-glass-pill px-4 py-1.5 rounded-full text-[#333] shadow-xs">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 stroke-[2.2]" />
                  <span className="font-medium">Pakistan Based</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono ios-glass-pill px-4 py-1.5 rounded-full text-[#333] shadow-xs">
                  <Heart className="w-3.5 h-3.5 text-[#fe2026] stroke-[2.2]" />
                  <span className="font-medium">Passion: Graphic Design</span>
                </div>
              </div>
            </div>

            {/* Right Column: Story & Stack */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#00bdf1] font-bold block mb-2">
                  [ ABOUT ME &bull; MEET THE DESIGNER ]
                </span>
                <h2 className="font-big-shoulders text-4xl sm:text-6xl font-black uppercase text-black tracking-tight leading-none">
                  CRAFTING BRANDS THAT DOMINATE FEEDS.
                </h2>
              </div>

              <p className="font-inter text-sm sm:text-base text-[#444] leading-relaxed">
                Hey! I am <span className="text-black font-semibold">Talha Zain</span>, a dedicated Graphic Designer from <span className="text-black font-semibold">Pakistan</span> with over 4 years of experience crafting visual brands, viral YouTube thumbnails, performance advertisements, and high-impact hypermotion motion graphics.
              </p>

              <p className="font-inter text-sm sm:text-base text-[#666] leading-relaxed">
                Whether you are a startup needing complete <span className="text-black font-semibold underline decoration-[#00bdf1] decoration-2">A-Z Branding &amp; Guidelines</span>, an e-commerce store requiring monthly social media posts and UGC ads, or a creator wanting thumbnails that triple your CTR—my goal is to deliver agency-grade assets with zero hassle.
              </p>

              {/* Design Tools Stack explicitly with Illustrator, Photoshop, Canva Pro, CapCut / AI Cut */}
              <div className="pt-6 border-t border-[#e5e5e5]">
                <span className="font-mono text-xs uppercase tracking-widest text-[#888] block mb-3 flex items-center gap-2 font-bold">
                  <Layers className="w-4 h-4 text-black" />
                  <span>MY CREATIVE SOFTWARE &amp; SUITE:</span>
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {DESIGN_STACK.map((tool, idx) => (
                    <span
                      key={idx}
                      className="font-mono text-xs px-3.5 py-1.5 rounded-xl ios-glass-pill text-black shadow-xs font-semibold hover:border-black transition-colors"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
