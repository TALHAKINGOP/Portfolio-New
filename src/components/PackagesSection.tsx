import React from 'react';
import { motion } from 'framer-motion';
import { Check, MessageSquare, ArrowUpRight, Zap, ShieldCheck } from 'lucide-react';
import { PACKAGES_DATA, PackageItem } from '../data/portfolioData';

interface PackagesSectionProps {
  onSelectPackage: (pkg: PackageItem) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackage }) => {
  return (
    <section id="packages" className="w-full py-16 sm:py-24 bg-white text-black overflow-hidden select-none border-b border-[#e5e5e5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#f0f0f0] border border-[#e0e0e0] px-3.5 py-1 rounded-full text-xs font-mono text-black font-semibold mb-4">
            <Zap className="w-3.5 h-3.5 text-emerald-600" />
            <span>TRANSPARENT PKR PRICING &bull; NO HIDDEN COSTS</span>
          </div>
          <h2 className="font-big-shoulders text-5xl sm:text-7xl font-black uppercase text-black tracking-tight leading-none">
            GRAPHIC DESIGN PACKAGES
          </h2>
          <p className="font-inter text-sm sm:text-base text-[#666] mt-3">
            High-tier agency execution at straightforward freelance rates. Choose a curated package or message me for a custom sprint.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES_DATA.map((pkg, idx) => {
            const isStarter = pkg.id === 'starter';
            const isPopular = pkg.popular;

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'bg-[#fafafa] border-2 border-black shadow-2xl transform lg:-translate-y-3'
                    : 'bg-[#fafafa] border border-[#e5e5e5] hover:border-[#aaa]'
                }`}
              >
                {/* Badge */}
                {pkg.badge && (
                  <div className={`absolute -top-3.5 left-8 px-3.5 py-1 rounded-full text-[11px] font-mono tracking-wider font-bold uppercase shadow-sm ${
                    isPopular 
                      ? 'bg-black text-white' 
                      : isStarter 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-[#e5e5e5] text-black'
                  }`}>
                    {pkg.badge}
                  </div>
                )}

                {/* Package Header */}
                <div>
                  <h3 className="font-big-shoulders text-3xl font-black uppercase text-black tracking-wide mt-2">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-[#666] font-inter mt-2 min-h-[36px] leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Price Display */}
                  <div className="my-6 pb-6 border-b border-[#e5e5e5]">
                    <div className="flex items-baseline gap-2">
                      <span className="font-big-shoulders text-5xl sm:text-6xl font-black text-black tracking-tight">
                        {pkg.pricePkr}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-[#777]">
                      Equivalent to {pkg.usdEquivalent} &bull; All Source Files Included
                    </span>
                  </div>

                  {/* Features Checklist */}
                  <div className="space-y-3 mb-8">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#888] block font-bold">
                      PACKAGE DELIVERABLES:
                    </span>
                    {pkg.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span className="text-xs sm:text-sm text-[#333] font-inter">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA and WhatsApp order button */}
                <div className="pt-4 border-t border-[#e5e5e5] space-y-3">
                  <button
                    onClick={() => onSelectPackage(pkg)}
                    className={`w-full py-3.5 rounded-xl font-host-grotesk font-bold text-sm tracking-wide uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                      isPopular
                        ? 'bg-black text-white hover:bg-[#00bdf1] hover:text-black'
                        : isStarter
                        ? 'bg-emerald-500 text-white hover:bg-black'
                        : 'bg-black text-white hover:bg-[#00bdf1] hover:text-black'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Order on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-between text-[11px] font-mono text-[#888] px-1">
                    <span>Delivery: {pkg.deliveryTime}</span>
                    <span>{pkg.revisions}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Payment Security & Trust Bar for Pakistan & Global */}
        <div className="mt-12 p-6 rounded-2xl bg-[#fafafa] border border-[#e5e5e5] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#666]">
          <div className="flex items-center gap-2 text-emerald-600 font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>VERIFIED CREATIVE PARTNER &bull; SAFE PAYMENT</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-[#555]">
            <span>PK: Raast / All Bank Transfers</span>
            <span>&bull;</span>
            <span>EasyPaisa &bull; JazzCash</span>
            <span>&bull;</span>
            <span>Global: Wise / Payoneer / Crypto (USDT)</span>
          </div>
        </div>
      </div>
    </section>
  );
};
