import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X, ChevronDown, Check } from 'lucide-react';
import { useCountry } from '../context/CountryContext';
import { COUNTRY_LIST } from '../data/pricingData';

interface HeaderNavProps {
  onSelectSection: (sectionId: string) => void;
  onOpenChat: () => void;
  onOpenAdmin?: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  onSelectSection,
  onOpenChat
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { country, setCountryCode } = useCountry();

  const navItems = [
    { label: 'Projects', id: 'projects' },
    { label: 'Services', id: 'services' },
    { label: 'Process', id: 'process' },
    { label: 'Packages', id: 'packages' },
    { label: 'About', id: 'about' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onSelectSection(id);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCountryDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-4 z-50 w-full px-3 sm:px-6 select-none transition-all">
      <div className="max-w-6xl mx-auto ios-glass rounded-full px-3.5 sm:px-5 py-2 flex items-center justify-between gap-2 shadow-[0_8px_30px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.06]">
        {/* Brand Wordmark */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 group cursor-pointer text-left focus:outline-none flex-shrink-0"
        >
          <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-host-grotesk font-bold text-xs tracking-tight transition-colors group-hover:bg-[#00bdf1] group-hover:text-black">
            TZ
          </div>
          <div className="flex flex-col">
            <span className="font-host-grotesk font-bold text-sm tracking-tight text-black leading-none">
              Talha Zain
            </span>
            <span className="text-[10px] sm:text-[11px] font-inter text-[#737373] mt-0.5 leading-none">
              Graphic Designer
            </span>
          </div>
        </button>

        {/* Center Navigation */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="px-3.5 py-1.5 rounded-full text-xs font-host-grotesk font-medium text-[#525252] hover:text-black hover:bg-black/[0.04] transition-all cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Country & Currency Selector + CTA */}
        <div className="flex items-center gap-2">
          {/* Country Switcher Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setCountryDropdownOpen((prev) => !prev)}
              aria-expanded={countryDropdownOpen}
              aria-label="Select country and currency"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] border border-black/[0.07] text-black transition-colors cursor-pointer"
            >
              <span className="text-sm leading-none">{country.flag}</span>
              <div className="hidden sm:flex flex-col text-left leading-none">
                <span className="text-[11px] font-host-grotesk font-semibold text-black">
                  {country.shortName} &middot; {country.currency}
                </span>
                <span className="text-[9px] font-inter text-[#737373] mt-0.5">
                  {country.marketLabel}
                </span>
              </div>
              <span className="sm:hidden text-[11px] font-host-grotesk font-semibold">
                {country.currency}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#666] transition-transform duration-200 ${
                  countryDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {countryDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2.5 w-72 bg-white border border-[#e5e5e5] rounded-2xl p-2 shadow-[0_20px_45px_rgba(0,0,0,0.12)] z-50"
                >
                  <div className="px-3 py-2 border-b border-[#f0f0f0] mb-1">
                    <span className="block text-[10px] font-host-grotesk uppercase tracking-wider font-semibold text-[#737373]">
                      Select Country &amp; Market
                    </span>
                    <span className="block text-[11px] font-inter text-[#525252] mt-0.5">
                      Current: {country.marketLabel} ({country.currency})
                    </span>
                  </div>

                  <div className="space-y-0.5">
                    {COUNTRY_LIST.map((opt) => {
                      const isActive = opt.code === country.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => {
                            setCountryCode(opt.code, true);
                            setCountryDropdownOpen(false);
                          }}
                          className={`w-full px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            isActive
                              ? 'bg-[#f5f5f5] text-black'
                              : 'hover:bg-[#fafafa] text-[#333]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-base leading-none flex-shrink-0">
                              {opt.flag}
                            </span>
                            <div className="min-w-0">
                              <span className="block text-xs font-host-grotesk font-semibold text-black truncate">
                                {opt.name}
                              </span>
                              <span className="block text-[10px] font-inter text-[#737373]">
                                {opt.marketLabel} &middot; {opt.currency}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            <span className="text-[10px] font-host-grotesk font-bold px-2 py-0.5 rounded-full bg-white border border-[#e5e5e5] text-black">
                              {opt.currency}
                            </span>
                            {isActive && <Check className="w-3.5 h-3.5 text-black" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-1.5 pt-2 px-3 pb-1 border-t border-[#f0f0f0] text-[10px] font-inter text-[#888]">
                    International prices are USD-based. Dubai is covered under UAE.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop CTA */}
          <button
            onClick={onOpenChat}
            className="hidden sm:flex items-center gap-1.5 bg-black text-white font-host-grotesk font-semibold text-xs px-4 sm:px-5 py-2 rounded-full hover:bg-[#00bdf1] hover:text-black transition-colors cursor-pointer flex-shrink-0"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full bg-black/[0.05] text-black cursor-pointer hover:bg-black/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="lg:hidden mt-2 max-w-6xl mx-auto ios-glass rounded-2xl p-4 shadow-xl flex flex-col gap-1"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="w-full text-left py-2.5 px-3 text-sm font-host-grotesk font-medium text-[#333] hover:text-black hover:bg-black/[0.04] rounded-xl transition-colors"
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenChat();
              }}
              className="mt-2 w-full py-3 bg-black text-white font-host-grotesk font-semibold text-xs rounded-xl flex items-center justify-center gap-2"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
