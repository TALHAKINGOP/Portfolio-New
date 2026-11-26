import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowUpRight, Check, Play } from 'lucide-react';
import { SERVICES_LIST } from '../data/portfolioData';

interface ServicesSectionProps {
  onOpenOrder: (serviceName?: string) => void;
  onOpenVideoModal?: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenOrder, onOpenVideoModal }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleRow = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const tickerItems = Array.from({ length: 6 }, () => ({
    title: 'SERVICES',
    sub: 'Selected Capabilities',
  }));

  return (
    <section id="services" className="w-full py-16 sm:py-24 bg-white text-black overflow-hidden select-none border-b border-[#e5e5e5]">
      {/* Minimal Architectural Marquee */}
      <div className="w-full overflow-hidden border-y border-[#e5e5e5] py-4 mb-16 bg-white">
        <div className="flex w-max items-baseline gap-12 sm:gap-16 animate-marquee">
          {tickerItems.map((item, idx) => (
            <div key={idx} className="flex items-baseline gap-5 flex-shrink-0">
              <span className="font-big-shoulders text-6xl sm:text-7xl md:text-8xl font-black uppercase text-black tracking-tight leading-none">
                {item.title}
              </span>
              <span className="font-host-grotesk text-xs sm:text-sm text-[#777] font-medium">
                {item.sub}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Clean Services Accordion List (No floating 3D laptop) */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="divide-y divide-[#e5e5e5] border-y border-[#e5e5e5] bg-white">
          {SERVICES_LIST.map((service, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={service.number} className="group transition-colors">
                <button
                  onClick={() => toggleRow(idx)}
                  className="w-full py-6 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                >
                  <div className="flex items-baseline gap-4 sm:gap-7">
                    <span className="font-host-grotesk text-sm sm:text-base font-medium text-[#999] tabular-nums w-6">
                      {service.number}
                    </span>

                    <h3 className="font-big-shoulders text-3xl sm:text-5xl md:text-6xl font-black uppercase text-black tracking-tight leading-none group-hover:text-[#00bdf1] transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 pl-10 sm:pl-0">
                    <span className="text-xs sm:text-sm font-inter text-[#666]">
                      {service.pill}
                    </span>

                    <div className="w-8 h-8 rounded-full border border-[#e0e0e0] flex items-center justify-center text-black group-hover:border-black group-hover:bg-black group-hover:text-white transition-colors flex-shrink-0">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden pb-8 pl-10 sm:pl-[52px] pr-4 sm:pr-8"
                    >
                      <p className="font-inter text-sm sm:text-base text-[#555] max-w-2xl leading-relaxed mb-6">
                        {service.description}
                      </p>

                      <div className="pt-4 border-t border-[#f0f0f0]">
                        <span className="font-host-grotesk text-xs uppercase tracking-wider text-[#888] block mb-3 font-semibold">
                          Deliverables
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 max-w-xl">
                          {service.deliverables.map((item, dIdx) => (
                            <div key={dIdx} className="flex items-center gap-2 text-xs sm:text-sm font-inter text-[#333]">
                              <Check className="w-3.5 h-3.5 text-black flex-shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <button
                          onClick={() => onOpenOrder(`Service: ${service.title}`)}
                          className="px-5 py-2.5 rounded-full bg-black text-white font-host-grotesk text-xs font-semibold hover:bg-[#00bdf1] hover:text-black transition-colors inline-flex items-center gap-2 cursor-pointer"
                        >
                          <span>Inquire on WhatsApp</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        {service.title.toLowerCase().includes('hypermotion') && onOpenVideoModal && (
                          <button
                            onClick={onOpenVideoModal}
                            className="px-5 py-2.5 rounded-full border border-[#d4d4d4] text-black font-host-grotesk text-xs font-semibold hover:border-black hover:bg-[#fafafa] transition-colors inline-flex items-center gap-2 cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>Watch Reel Preview</span>
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
