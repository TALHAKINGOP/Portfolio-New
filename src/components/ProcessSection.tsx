import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/portfolioData';

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="w-full py-16 sm:py-24 bg-white text-black overflow-hidden select-none border-b border-[#e5e5e5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-[#e5e5e5]">
          <div>
            <span className="font-host-grotesk text-xs uppercase tracking-widest text-[#737373] font-medium block mb-2">
              Workflow
            </span>
            <h2 className="font-big-shoulders text-5xl sm:text-7xl font-black uppercase text-black tracking-tight leading-none">
              MY PROCESS
            </h2>
          </div>

          <p className="font-inter text-xs sm:text-sm text-[#666] max-w-sm mt-4 sm:mt-0 leading-relaxed">
            A four-stage design sprint from initial brief to production master files. Clear communication and predictable turnarounds.
          </p>
        </div>

        {/* Minimal 4-Column Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#e5e5e5] rounded-3xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#e5e5e5] bg-white">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
              className="p-7 sm:p-8 flex flex-col justify-between bg-white hover:bg-[#fafafa] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="font-big-shoulders text-4xl font-black text-black leading-none">
                    {step.number}
                  </span>
                  <span className="text-xs font-host-grotesk text-[#888] font-medium">
                    {step.tag}
                  </span>
                </div>

                <h3 className="font-host-grotesk text-lg sm:text-xl font-bold text-black mb-3 tracking-tight">
                  {step.title}
                </h3>

                <p className="font-inter text-xs sm:text-sm text-[#666] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
