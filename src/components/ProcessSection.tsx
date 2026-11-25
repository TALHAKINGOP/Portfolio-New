import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/portfolioData';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="w-full py-16 sm:py-24 bg-white text-black overflow-hidden select-none border-b border-[#e5e5e5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-16 pb-6 border-b border-[#eee]">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#666] block mb-2">
              [ WORKFLOW &bull; 04-STEP SYSTEM ]
            </span>
            <h2 className="font-big-shoulders text-5xl sm:text-7xl font-black uppercase text-black tracking-tight leading-none">
              MY PROCESS
            </h2>
          </div>

          <p className="font-inter text-xs sm:text-sm text-[#777] max-w-sm mt-4 sm:mt-0 leading-relaxed">
            A structured, zero-friction sprint from raw brief to final source files. Clear communication, fast turnarounds, and no guesswork.
          </p>
        </div>

        {/* 4 Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="p-6 rounded-2xl bg-[#fafafa] border border-[#e5e5e5] hover:border-black transition-all flex flex-col justify-between"
            >
              <div>
                {/* Step Number */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-big-shoulders text-3xl font-black text-black">
                    {step.number}
                  </span>
                  <span className="text-[10px] font-mono font-semibold uppercase bg-black text-white px-2.5 py-0.5 rounded-full">
                    {step.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-big-shoulders text-2xl sm:text-3xl font-black uppercase text-black mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="font-inter text-xs sm:text-sm text-[#666] leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#eee] flex items-center justify-between text-[11px] font-mono text-[#999]">
                <span>Phase 0{idx + 1}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#00bdf1]" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
