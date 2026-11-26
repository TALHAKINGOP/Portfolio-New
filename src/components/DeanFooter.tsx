import React from 'react';
import { ArrowUp, ArrowUpRight, MessageSquare } from 'lucide-react';
import { TALHA_INFO } from '../data/portfolioData';
import { BUSINESS_WHATSAPP, buildWhatsAppUrl } from '../data/pricingData';
import { useCountry } from '../context/CountryContext';
import { trackAnalyticsEvent } from '../lib/supabase';

interface DeanFooterProps {
  onOpenChat: () => void;
  onOpenAdmin?: () => void;
}

export const DeanFooter: React.FC<DeanFooterProps> = ({ onOpenChat }) => {
  const { country } = useCountry();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-white pt-16 pb-24 md:pb-12 px-4 sm:px-8 select-none text-black">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* Clean Editorial CTA Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#e5e5e5]">
          <div>
            <span className="font-host-grotesk text-xs uppercase tracking-widest text-[#737373] font-medium block mb-3">
              Available for New Work
            </span>
            <h2 className="font-big-shoulders text-5xl sm:text-7xl font-black uppercase text-black tracking-tight leading-none">
              LET&apos;S WORK TOGETHER
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <a
              href={buildWhatsAppUrl(
                `Hello! I'm reaching out from ${country.flag} ${country.name} (${country.marketLabel}) to start a design project. Please share the details.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackAnalyticsEvent('whatsapp_click', `${country.code} - Footer Direct WhatsApp`)}
              className="px-7 py-3.5 rounded-full bg-black text-white font-host-grotesk font-semibold text-sm hover:bg-[#00bdf1] hover:text-black transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenChat}
              className="px-6 py-3.5 rounded-full border border-[#d4d4d4] text-black font-host-grotesk font-semibold text-sm hover:border-black transition-colors cursor-pointer"
            >
              Send Brief
            </button>
          </div>
        </div>

        {/* Clean 3-Column Studio Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-sm font-inter">
          <div className="space-y-2">
            <span className="font-host-grotesk font-bold text-black block">
              Talha Zain
            </span>
            <p className="text-xs sm:text-sm text-[#666] leading-relaxed max-w-xs">
              Graphic designer in Pakistan focused on brand identity, YouTube thumbnails, and hypermotion ads.
            </p>
          </div>

          <div className="space-y-2">
            <span className="font-host-grotesk font-bold text-black block">
              Contact
            </span>
            <div className="flex flex-col gap-1.5 text-xs sm:text-sm text-[#555]">
              <a
                href={`mailto:${TALHA_INFO.email}`}
                className="hover:text-black transition-colors w-fit"
              >
                {TALHA_INFO.email}
              </a>
              <a
                href={BUSINESS_WHATSAPP.baseUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackAnalyticsEvent('whatsapp_click', 'Footer Phone Link')}
                className="hover:text-black transition-colors w-fit font-medium text-black"
              >
                WhatsApp: {BUSINESS_WHATSAPP.display}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 text-xs sm:text-sm">
            <div className="space-y-2">
              <span className="font-host-grotesk font-bold text-black block">
                Index
              </span>
              <div className="flex flex-col gap-1.5 text-[#666]">
                <a href="#projects" className="hover:text-black transition-colors">Projects</a>
                <a href="#services" className="hover:text-black transition-colors">Services</a>
                <a href="#process" className="hover:text-black transition-colors">Process</a>
                <a href="#packages" className="hover:text-black transition-colors">Packages</a>
                <a href="#about" className="hover:text-black transition-colors">About</a>
              </div>
            </div>

            <div className="space-y-2">
              <span className="font-host-grotesk font-bold text-black block">
                Socials
              </span>
              <div className="flex flex-col gap-1.5 text-[#666]">
                <a href={TALHA_INFO.socials.instagram} target="_blank" rel="noreferrer" className="hover:text-black transition-colors">Instagram</a>
                <a href={TALHA_INFO.socials.behance} target="_blank" rel="noreferrer" className="hover:text-black transition-colors">Behance</a>
                <a href={TALHA_INFO.socials.youtube} target="_blank" rel="noreferrer" className="hover:text-black transition-colors">YouTube</a>
                <a href={BUSINESS_WHATSAPP.baseUrl} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-[#f0f0f0] flex items-center justify-between text-xs font-inter text-[#737373]">
          <span>&copy; 2026 Talha Zain. All rights reserved.</span>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-black hover:text-[#00bdf1] transition-colors cursor-pointer font-medium"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
