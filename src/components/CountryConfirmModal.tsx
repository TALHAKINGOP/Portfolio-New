import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Globe } from 'lucide-react';
import { useCountry } from '../context/CountryContext';
import { COUNTRY_LIST } from '../data/pricingData';

export const CountryConfirmModal: React.FC = () => {
  const {
    country,
    showConfirmPopup,
    detectedSuggestion,
    confirmCountry,
    dismissPopup,
  } = useCountry();

  const suggested = detectedSuggestion || country;

  return (
    <AnimatePresence>
      {showConfirmPopup && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:w-[390px] z-50 bg-white border border-[#e5e5e5] rounded-2xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.14)] text-black select-none"
          role="dialog"
          aria-label="Confirm your country and pricing market"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 text-xs font-host-grotesk font-semibold uppercase tracking-wider text-[#737373]">
              <Globe className="w-3.5 h-3.5 text-black" />
              <span>Region &amp; Pricing</span>
            </div>
            <button
              type="button"
              onClick={dismissPopup}
              className="p-1 rounded-full text-[#737373] hover:text-black hover:bg-[#f4f4f5] transition-colors cursor-pointer"
              aria-label="Close region popup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h4 className="font-host-grotesk font-bold text-base text-black leading-snug">
            Viewing {suggested.flag} {suggested.name} ({suggested.currency})
          </h4>
          <p className="text-xs font-inter text-[#666] mt-1 leading-relaxed">
            {suggested.market === 'pakistan'
              ? 'Local Pakistan pricing in PKR is currently active. Switch anytime below.'
              : `International USD-based pricing is active with ${suggested.currency} conversion. Switch anytime below.`}
          </p>

          {/* Primary Confirm */}
          <button
            type="button"
            onClick={() => confirmCountry(suggested.code)}
            className="mt-4 w-full py-2.5 px-4 rounded-full bg-black text-white font-host-grotesk font-semibold text-xs hover:bg-[#00bdf1] hover:text-black transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Continue with {suggested.name} ({suggested.currency})</span>
          </button>

          {/* Quick Country Switch Grid */}
          <div className="mt-3 pt-3 border-t border-[#f0f0f0]">
            <span className="block text-[11px] font-inter text-[#888] mb-2">
              Or choose another country:
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {COUNTRY_LIST.map((opt) => {
                const isSelected = opt.code === suggested.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => confirmCountry(opt.code)}
                    className={`px-2.5 py-2 rounded-xl border text-left text-xs font-inter transition-colors cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'border-black bg-[#fafafa] font-semibold text-black'
                        : 'border-[#e5e5e5] hover:border-black text-[#404040]'
                    }`}
                  >
                    <span className="truncate">
                      {opt.flag} {opt.shortName}
                    </span>
                    <span className="text-[10px] font-host-grotesk text-[#737373] ml-1">
                      {opt.currency}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
