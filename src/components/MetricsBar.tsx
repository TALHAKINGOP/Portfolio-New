import React from 'react';
import { motion } from 'framer-motion';
import { TALHA_INFO } from '../data/portfolioData';

export const MetricsBar: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto my-8 px-4 select-none">
      <div className="border border-[#e5e5e5] bg-white rounded-3xl p-6 sm:p-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-[#e5e5e5]">
          {TALHA_INFO.stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              className={`flex flex-col items-center lg:items-start ${idx > 0 ? 'pt-4 lg:pt-0 lg:pl-8' : ''}`}
            >
              <span className="font-big-shoulders text-4xl sm:text-5xl font-black text-black tracking-tight leading-none">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-inter text-[#737373] mt-2">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
