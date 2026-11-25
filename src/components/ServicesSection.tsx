import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowUpRight, Check } from 'lucide-react';
import { SERVICES_LIST, TALHA_INFO, ServiceRow } from '../data/portfolioData';

interface ServicesSectionProps {
  onOpenOrder: (serviceName?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenOrder }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // 01 open by default

  const toggleRow = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  // Repeated ticker text matching Screenshot 2: SERVICES what i offer SERVICES what i offer
  const tickerItems = [
    { title: "SERVICES", sub: "what i offer" },
    { title: "SERVICES", sub: "what i offer" },
    { title: "SERVICES", sub: "what i offer" },
    { title: "SERVICES", sub: "what i offer" },
    { title: "SERVICES", sub: "what i offer" },
    { title: "SERVICES", sub: "what i offer" },
  ];

  return (
    <section id="services" className="w-full py-16 sm:py-24 bg-white text-black overflow-hidden select-none border-b border-[#e5e5e5]">
      {/* 1. Infinite Services Marquee matching Screenshot 2 */}
      <div className="w-full overflow-hidden border-y border-[#eee] py-4 mb-16 bg-[#fafafa]">
        <div className="flex w-max items-center gap-12 sm:gap-16 animate-marquee">
          {tickerItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 sm:gap-8 flex-shrink-0">
              <span className="font-big-shoulders text-6xl sm:text-7xl md:text-8xl font-black uppercase text-black tracking-tight">
                {item.title}
              </span>
              <span className="font-host-grotesk text-xs sm:text-sm text-[#777] font-medium tracking-wide">
                {item.sub}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Services List Container with Floating 3D Blue Laptop */}
      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative">
        {/* Floating 3D Blue Laptop from Screenshot 2 */}
        <motion.div
          animate={{
            y: [0, -12, 0],
            rotate: [-1, 2, -1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-16 right-4 sm:right-16 md:right-24 w-28 sm:w-36 md:w-44 z-20 pointer-events-none drop-shadow-2xl"
        >
          <img
            src={TALHA_INFO.laptop3D}
            alt="3D Blue Laptop"
            className="w-full h-auto object-contain filter drop-shadow-[0_15px_15px_rgba(0,189,241,0.25)]"
          />
        </motion.div>

        {/* Services Rows List */}
        <div className="divide-y divide-[#e5e5e5] border-y border-[#e5e5e5] relative z-10 bg-white">
          {SERVICES_LIST.map((service, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={service.number}
                className="transition-colors group hover:bg-[#fafafa]"
              >
                {/* Header Row matching Screenshot 2 */}
                <button
                  onClick={() => toggleRow(idx)}
                  className="w-full py-6 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left cursor-pointer focus:outline-none"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    {/* Number */}
                    <span className="font-big-shoulders text-2xl sm:text-3xl font-black text-black/60 group-hover:text-black">
                      {service.number}
                    </span>

                    {/* Service Name in monumental Big Shoulders font */}
                    <h3 className="font-big-shoulders text-3xl sm:text-5xl md:text-6xl font-black uppercase text-black tracking-tight leading-none group-hover:text-[#00bdf1] transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  {/* Right side: Pill Tag & Plus Icon */}
                  <div className="flex items-center gap-4 sm:gap-6 pl-10 sm:pl-0">
                    {/* Gray Pill Tag matching Screenshot 2 */}
                    <span className="text-xs sm:text-sm font-host-grotesk font-medium text-[#444] bg-[#f0f0f0] px-4 py-1.5 rounded-full border border-[#e5e5e5] shadow-xs">
                      {service.pill}
                    </span>

                    {/* Plus / Minus Button */}
                    <div className="w-8 h-8 rounded-full border border-[#ddd] bg-white flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-colors flex-shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </button>

                {/* Expandable Accordion Body */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden pb-8 pl-10 sm:pl-16 pr-4 sm:pr-8"
                    >
                      <p className="font-inter text-sm sm:text-base text-[#555] max-w-2xl leading-relaxed mb-6">
                        {service.description}
                      </p>

                      <div className="pt-4 border-t border-[#eee]">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#888] block mb-2 font-semibold">
                          WHAT YOU GET:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-xl">
                          {service.deliverables.map((item, dIdx) => (
                            <div key={dIdx} className="flex items-center gap-2 text-xs font-inter text-[#333]">
                              <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6">
                        <button
                          onClick={() => onOpenOrder(`Service: ${service.title}`)}
                          className="px-6 py-2.5 rounded-full bg-black text-white font-host-grotesk text-xs uppercase font-bold hover:bg-[#00bdf1] hover:text-black transition-colors inline-flex items-center gap-2 cursor-pointer shadow-md"
                        >
                          <span>Inquire on WhatsApp</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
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
