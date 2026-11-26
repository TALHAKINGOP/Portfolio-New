import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowUpRight, MessageSquare, Clock } from 'lucide-react';
import {
  COUNTRY_LIST,
  THUMBNAIL_PACKAGES,
  BRANDING_PACKAGES,
  SOCIAL_MEDIA_PACKAGES,
  VIDEO_AD_PACKAGES,
  UGC_PACKAGE,
  CUSTOM_DESIGN_SERVICES,
  StandardPricingCard,
  VideoAdPackage,
  formatDualPrice,
  buildPackageWhatsAppMessage,
  buildWhatsAppUrl,
} from '../data/pricingData';
import { PackageItem } from '../data/portfolioData';
import { useCountry } from '../context/CountryContext';
import { trackAnalyticsEvent } from '../lib/supabase';

interface PackagesSectionProps {
  onSelectPackage?: (pkg: PackageItem) => void;
}

type CategoryTab =
  | 'all'
  | 'thumbnails'
  | 'branding'
  | 'social'
  | 'ads'
  | 'ugc';

const CATEGORY_TABS: { id: CategoryTab; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'thumbnails', label: 'YouTube Thumbnails' },
  { id: 'branding', label: 'Branding' },
  { id: 'social', label: 'Social Media' },
  { id: 'ads', label: 'Hypermotion & Ads' },
  { id: 'ugc', label: 'UGC Ads' },
];

export const PackagesSection: React.FC<PackagesSectionProps> = () => {
  const { country, setCountryCode, rates } = useCountry();
  const [activeTab, setActiveTab] = useState<CategoryTab>('all');

  const [voiceoverSelection, setVoiceoverSelection] = useState<
    Record<string, 'without' | 'with'>
  >({
    'ad-basic': 'without',
    'ad-standard': 'without',
    'ad-premium': 'with',
    'ad-advanced': 'with',
  });

  const renderStandardCard = (
    item: StandardPricingCard,
    ctaLabel: 'Get Started' | 'Order Now' = 'Get Started'
  ) => {
    const formatted = formatDualPrice(item.price, country, rates);
    const whatsappMsg = buildPackageWhatsAppMessage({
      country,
      serviceName: item.serviceName,
      packageName: item.name,
      formattedPrice: formatted,
    });

    return (
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.35 }}
        className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 ${
          item.featured
            ? 'bg-[#fafafa] border-2 border-black shadow-sm'
            : 'bg-white border border-[#e5e5e5] hover:border-black'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3 mb-3">
            <h4 className="font-host-grotesk font-bold text-lg sm:text-xl text-black tracking-tight leading-snug">
              {item.name}
            </h4>
            {item.featured && (
              <span className="text-[10px] font-host-grotesk font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black text-white flex-shrink-0">
                Popular
              </span>
            )}
          </div>

          <div className="pb-5 mb-5 border-b border-[#e5e5e5]">
            <div className="font-big-shoulders text-4xl sm:text-5xl font-black text-black tracking-tight leading-none">
              {formatted.displayPrice}
            </div>

            {country.market === 'pakistan' ? (
              <span className="text-[11px] font-inter text-[#737373] mt-1.5 block">
                Pakistan Local Rate (PKR)
              </span>
            ) : formatted.isConverted ? (
              <span className="text-[11px] font-inter text-[#737373] mt-1.5 block">
                Original: {formatted.originalUsdPrice} USD &middot; Billed in USD
              </span>
            ) : (
              <span className="text-[11px] font-inter text-[#737373] mt-1.5 block">
                International Standard Rate (USD)
              </span>
            )}
          </div>

          {item.description && (
            <p className="text-xs sm:text-sm font-inter text-[#525252] leading-relaxed mb-4">
              {item.description}
            </p>
          )}

          <ul className="space-y-2.5 mb-7">
            {item.deliverables.map((deliv, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Check className="w-3.5 h-3.5 text-black flex-shrink-0 mt-0.5 stroke-[2.2]" />
                <span className="text-xs sm:text-sm font-inter text-[#404040] leading-snug">
                  {deliv}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <a
          href={buildWhatsAppUrl(whatsappMsg)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackAnalyticsEvent('whatsapp_click', `${country.code} - ${item.name}`)
          }
          className={`w-full py-3 rounded-full font-host-grotesk font-semibold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
            item.featured
              ? 'bg-black text-white hover:bg-[#00bdf1] hover:text-black'
              : 'bg-white border border-black text-black hover:bg-black hover:text-white'
          }`}
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </motion.div>
    );
  };

  const renderVideoAdCard = (ad: VideoAdPackage) => {
    const selectedOption = voiceoverSelection[ad.id] || 'without';
    const withoutFormatted = formatDualPrice(ad.withoutVoiceover, country, rates);
    const withFormatted = formatDualPrice(ad.withVoiceover, country, rates);

    const activeFormatted =
      selectedOption === 'with' ? withFormatted : withoutFormatted;
    const activeVoiceLabel =
      selectedOption === 'with'
        ? 'With Professional Voice-over'
        : 'Without Voice-over';

    const whatsappMsg = buildPackageWhatsAppMessage({
      country,
      serviceName: ad.serviceName,
      packageName: ad.name,
      formattedPrice: activeFormatted,
      duration: ad.duration,
      voiceOverPreference: activeVoiceLabel,
    });

    return (
      <motion.div
        key={ad.id}
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.35 }}
        className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 ${
          ad.featured
            ? 'bg-[#fafafa] border-2 border-black shadow-sm'
            : 'bg-white border border-[#e5e5e5] hover:border-black'
        }`}
      >
        <div>
          {/* Title & Duration */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <h4 className="font-host-grotesk font-bold text-lg sm:text-xl text-black tracking-tight">
                {ad.name}
              </h4>
              <span className="inline-flex items-center gap-1.5 text-xs font-inter text-[#666] mt-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Duration: {ad.duration}</span>
              </span>
            </div>
            {ad.featured && (
              <span className="text-[10px] font-host-grotesk font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black text-white flex-shrink-0">
                Popular
              </span>
            )}
          </div>

          {/* Interactive Voice-over Option Selector */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#f4f4f5] border border-[#e5e5e5] mb-3">
            <button
              type="button"
              onClick={() =>
                setVoiceoverSelection((prev) => ({ ...prev, [ad.id]: 'without' }))
              }
              className={`px-3 py-2.5 rounded-lg text-left transition-all cursor-pointer ${
                selectedOption === 'without'
                  ? 'bg-white text-black shadow-xs ring-1 ring-black/10'
                  : 'text-[#666] hover:text-black'
              }`}
            >
              <span className="block text-[10px] font-host-grotesk uppercase tracking-wider font-semibold text-[#737373]">
                Without Voice-over
              </span>
              <span className="block font-big-shoulders text-2xl sm:text-3xl font-black text-black leading-none mt-1">
                {withoutFormatted.displayPrice}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                setVoiceoverSelection((prev) => ({ ...prev, [ad.id]: 'with' }))
              }
              className={`px-3 py-2.5 rounded-lg text-left transition-all cursor-pointer ${
                selectedOption === 'with'
                  ? 'bg-black text-white shadow-xs'
                  : 'text-[#666] hover:text-black'
              }`}
            >
              <span
                className={`block text-[10px] font-host-grotesk uppercase tracking-wider font-semibold ${
                  selectedOption === 'with' ? 'text-white/75' : 'text-[#737373]'
                }`}
              >
                With Voice-over
              </span>
              <span
                className={`block font-big-shoulders text-2xl sm:text-3xl font-black leading-none mt-1 ${
                  selectedOption === 'with' ? 'text-white' : 'text-black'
                }`}
              >
                {withFormatted.displayPrice}
              </span>
            </button>
          </div>

          {activeFormatted.isConverted && (
            <p className="text-[11px] font-inter text-[#737373] mb-4">
              Original USD: {activeFormatted.originalUsdPrice} USD ({activeVoiceLabel}) &middot; Final invoice in USD
            </p>
          )}

          {/* Includes */}
          <div className="pt-4 border-t border-[#e5e5e5] mb-7">
            <span className="block text-[11px] font-host-grotesk uppercase tracking-wider font-semibold text-[#737373] mb-3">
              Includes
            </span>
            <ul className="space-y-2">
              {ad.includes.map((inc, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check className="w-3.5 h-3.5 text-black flex-shrink-0 mt-0.5 stroke-[2.2]" />
                  <span className="text-xs sm:text-sm font-inter text-[#404040]">
                    {inc}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <a
          href={buildWhatsAppUrl(whatsappMsg)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackAnalyticsEvent(
              'whatsapp_click',
              `${country.code} - ${ad.name} (${ad.duration}, ${activeVoiceLabel})`
            )
          }
          className={`w-full py-3 rounded-full font-host-grotesk font-semibold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
            ad.featured
              ? 'bg-black text-white hover:bg-[#00bdf1] hover:text-black'
              : 'bg-white border border-black text-black hover:bg-black hover:text-white'
          }`}
        >
          <span>Order Now &middot; {activeFormatted.displayPrice}</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </motion.div>
    );
  };

  const showCategory = (cat: Exclude<CategoryTab, 'all'>) =>
    activeTab === 'all' || activeTab === cat;

  const ugcFormatted = formatDualPrice(UGC_PACKAGE.price, country, rates);
  const ugcWhatsappMsg = buildPackageWhatsAppMessage({
    country,
    serviceName: UGC_PACKAGE.serviceName,
    packageName: UGC_PACKAGE.name,
    formattedPrice: ugcFormatted,
  });

  return (
    <section
      id="packages"
      className="w-full py-16 sm:py-24 bg-white text-black overflow-hidden select-none border-b border-[#e5e5e5]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Header + Country/Market Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#e5e5e5]">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="font-host-grotesk text-xs uppercase tracking-widest text-[#737373] font-medium">
                Pricing &amp; Packages
              </span>
              <span className="text-[#d4d4d4]">&bull;</span>
              <span className="font-host-grotesk text-xs font-semibold text-black">
                {country.flag} {country.marketLabel} ({country.currency})
              </span>
            </div>
            <h2 className="font-big-shoulders text-5xl sm:text-7xl font-black uppercase text-black tracking-tight leading-none">
              SERVICES &amp; RATES
            </h2>
            <p className="font-inter text-xs sm:text-sm text-[#525252] mt-3 max-w-xl leading-relaxed">
              {country.market === 'pakistan'
                ? 'Showing local Pakistan pricing in PKR across YouTube thumbnails, branding, social media, hypermotion ads, and UGC.'
                : 'Showing International market pricing based in USD. GBP and AED display live approximate conversions; final quotation and billing are in USD.'}
            </p>
          </div>

          {/* Inline Country & Currency Switcher */}
          <div className="flex flex-col items-start lg:items-end gap-2">
            <div
              className="inline-flex flex-wrap items-center p-1 rounded-2xl sm:rounded-full bg-[#f4f4f5] border border-[#e5e5e5] gap-1"
              role="group"
              aria-label="Country and pricing market selector"
            >
              {COUNTRY_LIST.map((opt) => {
                const isActive = opt.code === country.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setCountryCode(opt.code, true)}
                    title={`${opt.name} (${opt.currency})`}
                    className={`px-3.5 py-2 rounded-full text-xs font-host-grotesk font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-black text-white shadow-xs'
                        : 'text-[#666] hover:text-black'
                    }`}
                  >
                    <span>{opt.flag}</span>
                    <span>{opt.shortName}</span>
                    <span className="opacity-75 text-[10px]">{opt.currency}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] font-inter text-[#737373]">
              {country.market === 'pakistan'
                ? 'Local PKR rates apply exclusively to Pakistan clients.'
                : 'International prices are approximate and billed in USD.'}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto py-5 border-b border-[#f0f0f0]">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-host-grotesk font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-black text-white'
                  : 'bg-[#f5f5f5] text-[#525252] hover:text-black hover:bg-[#eaeaea]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-16 sm:space-y-20 pt-10 sm:pt-12">
          {/* 1. YOUTUBE THUMBNAIL DESIGN */}
          {showCategory('thumbnails') && (
            <div id="pricing-thumbnails">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-7">
                <div>
                  <span className="font-host-grotesk text-xs font-medium text-[#737373] uppercase tracking-wider">
                    01 &mdash; Video Packaging
                  </span>
                  <h3 className="font-big-shoulders text-3xl sm:text-5xl font-black uppercase text-black tracking-tight mt-1">
                    YOUTUBE THUMBNAIL DESIGN
                  </h3>
                </div>
                <span className="text-xs sm:text-sm font-inter text-[#666]">
                  Designed for high click-through rates across all niches
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {THUMBNAIL_PACKAGES.map((pkg) => renderStandardCard(pkg, 'Get Started'))}
              </div>
            </div>
          )}

          {/* 2. BRANDING PACKAGES */}
          {showCategory('branding') && (
            <div id="pricing-branding" className="pt-8 border-t border-[#efefef]">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-7">
                <div>
                  <span className="font-host-grotesk text-xs font-medium text-[#737373] uppercase tracking-wider">
                    02 &mdash; Visual Identity
                  </span>
                  <h3 className="font-big-shoulders text-3xl sm:text-5xl font-black uppercase text-black tracking-tight mt-1">
                    BRANDING PACKAGES
                  </h3>
                </div>
                <span className="text-xs sm:text-sm font-inter text-[#666]">
                  Complete logo suites, typography systems, and brand guidelines
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {BRANDING_PACKAGES.map((pkg) => renderStandardCard(pkg, 'Order Now'))}
              </div>
            </div>
          )}

          {/* 3. SOCIAL MEDIA DESIGN */}
          {showCategory('social') && (
            <div id="pricing-social" className="pt-8 border-t border-[#efefef]">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-7">
                <div>
                  <span className="font-host-grotesk text-xs font-medium text-[#737373] uppercase tracking-wider">
                    03 &mdash; Feed &amp; Carousels
                  </span>
                  <h3 className="font-big-shoulders text-3xl sm:text-5xl font-black uppercase text-black tracking-tight mt-1">
                    SOCIAL MEDIA DESIGN
                  </h3>
                </div>
                <span className="text-xs sm:text-sm font-inter text-[#666]">
                  Single posts, swipeable carousels, and monthly post bundles
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
                {SOCIAL_MEDIA_PACKAGES.slice(0, 3).map((pkg) =>
                  renderStandardCard(pkg, 'Get Started')
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {SOCIAL_MEDIA_PACKAGES.slice(3).map((pkg) =>
                  renderStandardCard(pkg, 'Order Now')
                )}
              </div>
            </div>
          )}

          {/* 4. ADVERTISEMENT & HYPERMOTION */}
          {showCategory('ads') && (
            <div id="pricing-ads" className="pt-8 border-t border-[#efefef]">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-7">
                <div>
                  <span className="font-host-grotesk text-xs font-medium text-[#737373] uppercase tracking-wider">
                    04 &mdash; Motion Video Ads
                  </span>
                  <h3 className="font-big-shoulders text-3xl sm:text-5xl font-black uppercase text-black tracking-tight mt-1">
                    ADVERTISEMENT &amp; HYPERMOTION
                  </h3>
                </div>
                <span className="text-xs sm:text-sm font-inter text-[#666]">
                  Select Without Voice-over or With Professional Voice-over on each tier
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {VIDEO_AD_PACKAGES.map((ad) => renderVideoAdCard(ad))}
              </div>

              <div className="mt-5 p-4 sm:p-5 rounded-2xl bg-[#fafafa] border border-[#e5e5e5] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-inter text-[#525252]">
                <span>
                  &bull; Voice-over packages include professional voice artist recording and synchronization.
                </span>
                <span>
                  &bull; Non-voice-over packages include sound effects and background music.
                </span>
              </div>
            </div>
          )}

          {/* 5. UGC ADVERTISEMENT */}
          {showCategory('ugc') && (
            <div id="pricing-ugc" className="pt-8 border-t border-[#efefef]">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-7">
                <div>
                  <span className="font-host-grotesk text-xs font-medium text-[#737373] uppercase tracking-wider">
                    05 &mdash; Creator Style Video
                  </span>
                  <h3 className="font-big-shoulders text-3xl sm:text-5xl font-black uppercase text-black tracking-tight mt-1">
                    UGC ADVERTISEMENT
                  </h3>
                </div>
              </div>

              <div className="rounded-2xl border border-[#e5e5e5] bg-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-4 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#f0f0f0] pb-4">
                    <div>
                      <h4 className="font-host-grotesk font-bold text-xl sm:text-2xl text-black">
                        {UGC_PACKAGE.name}
                      </h4>
                      {ugcFormatted.isConverted && (
                        <span className="text-xs font-inter text-[#737373]">
                          Original: {ugcFormatted.originalUsdPrice} USD &middot; Billed in USD
                        </span>
                      )}
                    </div>
                    <div className="font-big-shoulders text-4xl sm:text-5xl font-black text-black leading-none">
                      {ugcFormatted.displayPrice}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-6">
                    {UGC_PACKAGE.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-black flex-shrink-0 mt-0.5 stroke-[2]" />
                        <span className="text-xs sm:text-sm font-inter text-[#404040]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs font-inter text-[#737373] pt-2">
                    Note: {UGC_PACKAGE.note}
                  </p>
                </div>

                <div className="lg:w-64 flex-shrink-0">
                  <a
                    href={buildWhatsAppUrl(ugcWhatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackAnalyticsEvent('whatsapp_click', `${country.code} - ${UGC_PACKAGE.name}`)
                    }
                    className="w-full py-3.5 px-6 rounded-full bg-black text-white font-host-grotesk font-semibold text-sm hover:bg-[#00bdf1] hover:text-black transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Order Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* 6. CUSTOM DESIGN SERVICES */}
          <div className="pt-8 border-t border-[#efefef]">
            <div className="rounded-3xl border border-[#e5e5e5] bg-[#fafafa] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <span className="font-host-grotesk text-xs uppercase tracking-widest text-[#737373] font-medium block">
                  Custom Design Services
                </span>
                <h3 className="font-big-shoulders text-3xl sm:text-5xl font-black uppercase text-black tracking-tight leading-none">
                  HAVE A DIFFERENT CREATIVE PROJECT IN MIND?
                </h3>

                <div className="flex flex-wrap gap-2 pt-1">
                  {CUSTOM_DESIGN_SERVICES.map((service) => (
                    <span
                      key={service}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-[#e5e5e5] text-xs font-inter text-[#333]"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                <p className="text-sm font-inter text-[#525252] pt-1">
                  Custom projects? Let&apos;s discuss your requirements.
                </p>
              </div>

              <div className="flex-shrink-0">
                <a
                  href={buildWhatsAppUrl(
                    `Hello! I have a custom graphic design project in mind.\n• Country: ${country.flag} ${country.name} (${country.marketLabel})\n• Requirement: Custom Design Services (Posters / Flyers / Packaging / Banners)\n\nLet's discuss the details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackAnalyticsEvent('whatsapp_click', `${country.code} - Custom Design Services`)
                  }
                  className="px-7 py-3.5 rounded-full bg-black text-white font-host-grotesk font-semibold text-sm hover:bg-[#00bdf1] hover:text-black transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Discuss on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
