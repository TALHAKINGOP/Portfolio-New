import React, { useState, useRef, useCallback } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface ComparisonCase {
  id: string;
  tabLabel: string;
  title: string;
  beforeLabel: string;
  afterLabel: string;
  image: string;
  description: string;
}

const COMPARISON_CASES: ComparisonCase[] = [
  {
    id: 'thumbnail',
    tabLabel: 'Color & Contrast Grade',
    title: 'Raw Composite to Studio Finish',
    beforeLabel: 'Before — Raw Layout',
    afterLabel: 'After — Graded Finish',
    image: 'https://framerusercontent.com/images/0Tsd2w5kFi3BRRMjNlfSdUybSDs.jpg',
    description: 'Comparing an ungraded low-contrast composite against the final color-calibrated and contrast-balanced delivery.'
  },
  {
    id: 'logo-brand',
    tabLabel: 'Identity Mockup',
    title: 'Monochrome Pass to Brand Presentation',
    beforeLabel: 'Before — Flat Draft',
    afterLabel: 'After — Final Presentation',
    image: 'https://framerusercontent.com/images/RsTnHvfNRK76yx5K3cW06cQitqg.jpg',
    description: 'Side-by-side comparison of the uncalibrated structural proof and the final lighting and tonal finish.'
  }
];

export const BeforeAfterSlider: React.FC = () => {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentCase = COMPARISON_CASES[activeCaseIdx];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const clampedX = Math.max(0, Math.min(x, rect.width));
    const percent = (clampedX / rect.width) * 100;
    setSliderPos(percent);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) handleMove(e.touches[0].clientX);
  };

  return (
    <section
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className="w-full py-16 sm:py-24 bg-white text-black border-b border-[#e5e5e5] relative overflow-hidden select-none"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <span className="font-host-grotesk text-xs uppercase tracking-widest text-[#737373] font-medium block mb-2">
              Visual Comparison
            </span>
            <h2 className="font-big-shoulders text-4xl sm:text-6xl font-black uppercase text-black leading-none tracking-tight">
              RAW DRAFT TO FINAL GRADE
            </h2>
          </div>

          {/* Clean Tab Switcher */}
          <div className="inline-flex items-center p-1 bg-[#f5f5f5] rounded-full border border-[#e5e5e5] self-start md:self-auto">
            {COMPARISON_CASES.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveCaseIdx(idx);
                  setSliderPos(50);
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-host-grotesk font-medium transition-all cursor-pointer ${
                  activeCaseIdx === idx
                    ? 'bg-black text-white'
                    : 'text-[#666] hover:text-black'
                }`}
              >
                {item.tabLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Showcase */}
        <div className="rounded-3xl overflow-hidden border border-[#e5e5e5] bg-white">
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={onMouseMove}
            onTouchMove={onTouchMove}
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] cursor-ew-resize overflow-hidden bg-[#f5f5f5]"
          >
            {/* After Layer (Full color & contrast graded finish on the exact same mockup) */}
            <div className="absolute inset-0">
              <img
                src={currentCase.image}
                alt={currentCase.afterLabel}
                className="w-full h-full object-cover filter contrast-[1.08] saturate-[1.15]"
                draggable={false}
              />
              <span className="absolute top-4 sm:top-6 right-4 sm:right-6 bg-black/80 text-white px-3 py-1 rounded-full text-[11px] font-host-grotesk font-medium tracking-wide">
                {currentCase.afterLabel}
              </span>
            </div>

            {/* Before Layer (Exact same mockup as flat, desaturated raw draft with alignment grid) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <img
                src={currentCase.image}
                alt={currentCase.beforeLabel}
                style={{ width: containerRef.current ? containerRef.current.clientWidth : '100vw' }}
                className="h-full object-cover max-w-none filter grayscale contrast-[0.65] brightness-[1.08] blur-[0.5px]"
                draggable={false}
              />
              {/* Subtle raw draft alignment grid */}
              <div
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(0,0,0,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.25) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />
              <span className="absolute top-4 sm:top-6 left-4 sm:left-6 bg-white/90 text-black border border-black/10 px-3 py-1 rounded-full text-[11px] font-host-grotesk font-medium tracking-wide">
                {currentCase.beforeLabel}
              </span>
            </div>

            {/* Clean Divider Handle */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.35)] z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-black shadow-lg flex items-center justify-center border border-black/15 pointer-events-auto cursor-grab active:cursor-grabbing">
                <MoveHorizontal className="w-4 h-4 text-black" />
              </div>
            </div>
          </div>

          {/* Clean Bottom Caption Bar */}
          <div className="px-5 py-4 sm:px-7 sm:py-5 bg-white border-t border-[#e5e5e5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h4 className="font-host-grotesk font-semibold text-sm sm:text-base text-black">
                {currentCase.title}
              </h4>
              <p className="text-xs sm:text-sm font-inter text-[#666] mt-0.5">
                {currentCase.description}
              </p>
            </div>
            <span className="text-xs font-inter text-[#888] flex-shrink-0">
              Drag handle to compare
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
