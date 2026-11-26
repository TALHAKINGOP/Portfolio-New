export type CountryCode = 'PK' | 'US' | 'GB' | 'AE';
export type CurrencyCode = 'PKR' | 'USD' | 'GBP' | 'AED';
export type MarketType = 'pakistan' | 'international';

export const BUSINESS_WHATSAPP = {
  display: '+92 340 4725633',
  clean: '923404725633',
  baseUrl: 'https://wa.me/923404725633',
};

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_WHATSAPP.baseUrl}?text=${encodeURIComponent(message)}`;
}

export interface CountryOption {
  code: CountryCode;
  name: string;
  shortName: string;
  flag: string;
  currency: CurrencyCode;
  market: MarketType;
  marketLabel: string;
  note?: string;
}

export const COUNTRIES: Record<CountryCode, CountryOption> = {
  PK: {
    code: 'PK',
    name: 'Pakistan',
    shortName: 'Pakistan',
    flag: '🇵🇰',
    currency: 'PKR',
    market: 'pakistan',
    marketLabel: 'Pakistan Market',
  },
  US: {
    code: 'US',
    name: 'United States',
    shortName: 'USA',
    flag: '🇺🇸',
    currency: 'USD',
    market: 'international',
    marketLabel: 'International',
  },
  GB: {
    code: 'GB',
    name: 'United Kingdom',
    shortName: 'UK',
    flag: '🇬🇧',
    currency: 'GBP',
    market: 'international',
    marketLabel: 'International',
  },
  AE: {
    code: 'AE',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    flag: '🇦🇪',
    currency: 'AED',
    market: 'international',
    marketLabel: 'International',
    note: 'Includes Dubai, Abu Dhabi & all Emirates',
  },
};

export const COUNTRY_LIST: CountryOption[] = [
  COUNTRIES.PK,
  COUNTRIES.US,
  COUNTRIES.GB,
  COUNTRIES.AE,
];

// ==========================================
// INTERNATIONAL CURRENCY CONVERSION (USD BASE)
// ==========================================
export interface ExchangeRates {
  USD: number;
  GBP: number;
  AED: number;
  updatedAt?: string;
  source?: 'fallback' | 'cache' | 'live';
}

export const FALLBACK_EXCHANGE_RATES: ExchangeRates = {
  USD: 1.0,
  GBP: 0.763,
  AED: 3.67,
  source: 'fallback',
};

const FX_CACHE_KEY = 'talha_intl_fx_rates_v1';
const FX_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

export function getCachedExchangeRates(): ExchangeRates {
  try {
    const raw = localStorage.getItem(FX_CACHE_KEY);
    if (!raw) return FALLBACK_EXCHANGE_RATES;
    const parsed = JSON.parse(raw) as ExchangeRates & { timestamp?: number };
    if (
      typeof parsed.GBP === 'number' &&
      typeof parsed.AED === 'number' &&
      parsed.GBP > 0 &&
      parsed.AED > 0
    ) {
      return {
        USD: 1.0,
        GBP: parsed.GBP,
        AED: parsed.AED,
        updatedAt: parsed.updatedAt,
        source: 'cache',
      };
    }
  } catch {
    // Ignore invalid storage entries
  }
  return FALLBACK_EXCHANGE_RATES;
}

/**
 * Fetches live USD -> GBP and USD -> AED exchange rates with caching and safe fallback.
 * Pakistan PKR prices are completely independent and NEVER affected by exchange rates.
 */
export async function fetchLatestExchangeRates(): Promise<ExchangeRates> {
  try {
    const raw = localStorage.getItem(FX_CACHE_KEY);
    if (raw) {
      const cached = JSON.parse(raw) as ExchangeRates & { timestamp?: number };
      if (cached.timestamp && Date.now() - cached.timestamp < FX_CACHE_TTL_MS) {
        return {
          USD: 1.0,
          GBP: cached.GBP,
          AED: cached.AED,
          updatedAt: cached.updatedAt,
          source: 'cache',
        };
      }
    }
  } catch {
    // Proceed to fetch
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);

  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD', {
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const gbp = Number(json?.rates?.GBP);
    const aed = Number(json?.rates?.AED);

    if (gbp > 0 && aed > 0) {
      const fresh: ExchangeRates & { timestamp: number } = {
        USD: 1.0,
        GBP: gbp,
        AED: aed,
        updatedAt: new Date().toISOString(),
        source: 'live',
        timestamp: Date.now(),
      };
      try {
        localStorage.setItem(FX_CACHE_KEY, JSON.stringify(fresh));
      } catch {
        // Ignore quota errors
      }
      return fresh;
    }
  } catch {
    clearTimeout(timeout);
  }

  return getCachedExchangeRates();
}

/**
 * Customer-friendly rounding for converted GBP / AED prices from USD.
 */
function roundFriendly(value: number, currency: 'USD' | 'GBP' | 'AED'): number {
  if (currency === 'USD') return Math.round(value);
  if (value >= 150) return Math.round(value / 5) * 5;
  if (currency === 'AED' && value >= 50) return Math.round(value / 5) * 5;
  return Math.max(1, Math.round(value));
}

function formatSingleIntl(amount: number, currency: 'USD' | 'GBP' | 'AED'): string {
  const formatted = amount.toLocaleString('en-US');
  if (currency === 'USD') return `$${formatted}`;
  if (currency === 'GBP') return `£${formatted}`;
  return `AED ${formatted}`;
}

export interface DualPriceRange {
  pkrMin: number;
  pkrMax?: number;
  usdMin: number;
  usdMax?: number;
}

export interface FormattedPackagePrice {
  displayPrice: string;
  originalUsdPrice: string;
  originalPkrPrice: string;
  isConverted: boolean;
  market: MarketType;
  currency: CurrencyCode;
}

/**
 * Formats pricing strictly by Market:
 * - Market A (Pakistan): always displays independent PKR price.
 * - Market B (International): USD is source of truth; GBP/AED are converted from USD.
 */
export function formatDualPrice(
  price: DualPriceRange,
  country: CountryOption,
  rates: ExchangeRates
): FormattedPackagePrice {
  const originalPkrPrice =
    price.pkrMax && price.pkrMax > price.pkrMin
      ? `PKR ${price.pkrMin.toLocaleString('en-US')}–${price.pkrMax.toLocaleString('en-US')}`
      : `PKR ${price.pkrMin.toLocaleString('en-US')}`;

  const originalUsdPrice =
    price.usdMax && price.usdMax > price.usdMin
      ? `$${price.usdMin.toLocaleString('en-US')}–$${price.usdMax.toLocaleString('en-US')}`
      : `$${price.usdMin.toLocaleString('en-US')}`;

  if (country.market === 'pakistan') {
    return {
      displayPrice: originalPkrPrice,
      originalUsdPrice,
      originalPkrPrice,
      isConverted: false,
      market: 'pakistan',
      currency: 'PKR',
    };
  }

  // Market B — International (Base USD)
  if (country.currency === 'USD') {
    return {
      displayPrice: originalUsdPrice,
      originalUsdPrice,
      originalPkrPrice,
      isConverted: false,
      market: 'international',
      currency: 'USD',
    };
  }

  const targetCurrency = country.currency as 'GBP' | 'AED';
  const rate = rates[targetCurrency] || FALLBACK_EXCHANGE_RATES[targetCurrency];
  const minConverted = roundFriendly(price.usdMin * rate, targetCurrency);

  if (price.usdMax && price.usdMax > price.usdMin) {
    let maxConverted = roundFriendly(price.usdMax * rate, targetCurrency);
    if (maxConverted <= minConverted) {
      maxConverted = minConverted + 1;
    }
    const minStr = formatSingleIntl(minConverted, targetCurrency);
    const maxStr =
      targetCurrency === 'AED'
        ? maxConverted.toLocaleString('en-US')
        : formatSingleIntl(maxConverted, targetCurrency);
    return {
      displayPrice: `${minStr}–${maxStr}`,
      originalUsdPrice,
      originalPkrPrice,
      isConverted: true,
      market: 'international',
      currency: targetCurrency,
    };
  }

  return {
    displayPrice: formatSingleIntl(minConverted, targetCurrency),
    originalUsdPrice,
    originalPkrPrice,
    isConverted: true,
    market: 'international',
    currency: targetCurrency,
  };
}

/**
 * Generates the exact WhatsApp inquiry message required per market & currency rules.
 */
export function buildPackageWhatsAppMessage(params: {
  country: CountryOption;
  serviceName: string;
  packageName: string;
  formattedPrice: FormattedPackagePrice;
  duration?: string;
  voiceOverPreference?: string;
}): string {
  const {
    country,
    serviceName,
    packageName,
    formattedPrice,
    duration,
    voiceOverPreference,
  } = params;

  const lines: string[] = [
    `Hello! I'm interested in the *${packageName}* package.`,
    `• Country: ${country.flag} ${country.name}`,
    `• Service: ${serviceName}`,
    `• Package: ${packageName}`,
  ];

  if (duration) {
    lines.push(`• Duration: ${duration}`);
  }
  if (voiceOverPreference) {
    lines.push(`• Voice-over: ${voiceOverPreference}`);
  }

  if (country.market === 'pakistan') {
    lines.push(`• Price: ${formattedPrice.originalPkrPrice}`);
  } else {
    lines.push(`• Base USD Price: ${formattedPrice.originalUsdPrice} USD`);
    if (formattedPrice.isConverted) {
      lines.push(
        `• Displayed (${formattedPrice.currency}): ${formattedPrice.displayPrice} (Approx. conversion; billed in USD)`
      );
    }
  }

  lines.push('', 'Please share the details to get started.');
  return lines.join('\n');
}

// ==========================================
// DUAL-MARKET SERVICE & PACKAGE CATALOG
// ==========================================
export interface StandardPricingCard {
  id: string;
  serviceName: string;
  name: string;
  price: DualPriceRange;
  description?: string;
  deliverables: string[];
  featured?: boolean;
}

// 1. YouTube Thumbnail Design
export const THUMBNAIL_PACKAGES: StandardPricingCard[] = [
  {
    id: 'thumb-simple',
    serviceName: 'YouTube Thumbnail Design',
    name: 'Simple Thumbnail',
    price: { pkrMin: 500, pkrMax: 800, usdMin: 5, usdMax: 8 },
    deliverables: [
      'Clean typography',
      'Basic image placement',
      'Simple background',
      'Basic color correction',
      'Minimal text effects',
    ],
  },
  {
    id: 'thumb-trending',
    serviceName: 'YouTube Thumbnail Design',
    name: 'Trending Thumbnail',
    price: { pkrMin: 800, pkrMax: 1200, usdMin: 8, usdMax: 12 },
    featured: true,
    deliverables: [
      'Trend-inspired composition',
      'Eye-catching typography',
      'Subject cutouts',
      'Attractive color combinations',
      'Visual effects',
      'Curiosity-driven design',
    ],
  },
  {
    id: 'thumb-documentary',
    serviceName: 'YouTube Thumbnail Design',
    name: 'Raw / Documentary Thumbnail',
    price: { pkrMin: 1000, pkrMax: 1500, usdMin: 10, usdMax: 15 },
    deliverables: [
      'Natural-looking photography',
      'Realistic composition',
      'Minimal professional editing',
      'Subtle color grading',
      'Documentary-style visuals',
    ],
  },
  {
    id: 'thumb-cinematic',
    serviceName: 'YouTube Thumbnail Design',
    name: 'Cinematic Thumbnail',
    price: { pkrMin: 2000, pkrMax: 3000, usdMin: 20, usdMax: 30 },
    deliverables: [
      'Advanced photo manipulation',
      'Cinematic lighting and shadows',
      'Professional color grading',
      'Multiple image compositions',
      'Advanced visual effects',
      'High-end visual storytelling',
    ],
  },
];

// 2. Branding Packages
export const BRANDING_PACKAGES: StandardPricingCard[] = [
  {
    id: 'brand-starter',
    serviceName: 'Branding Packages',
    name: 'Starter Branding',
    price: { pkrMin: 6000, usdMin: 50 },
    deliverables: [
      'Primary logo',
      '2 initial logo concepts',
      'Brand color palette',
      'Typography selection',
      'PNG, JPG and PDF files',
      'Basic brand presentation',
    ],
  },
  {
    id: 'brand-pro',
    serviceName: 'Branding Packages',
    name: 'Professional Branding',
    price: { pkrMin: 10000, usdMin: 90 },
    featured: true,
    deliverables: [
      'Professional logo design',
      'Primary and secondary logo variations',
      'Color palette',
      'Typography system',
      'Business card',
      'Social media profile picture',
      'Social media cover',
      'Mini brand guidelines PDF',
      'Multiple logo export formats',
    ],
  },
  {
    id: 'brand-complete',
    serviceName: 'Branding Packages',
    name: 'Complete Brand Identity',
    price: { pkrMin: 15000, pkrMax: 20000, usdMin: 150, usdMax: 200 },
    deliverables: [
      'Complete logo suite',
      'Logo variations',
      'Brand color system',
      'Typography system',
      'Full brand guidelines',
      'Business card and letterhead',
      'Social media templates',
      'Stationery design',
      'Packaging design concept',
      'Brand mockups',
      'Final brand asset package',
    ],
  },
];

// 3. Social Media Design
export const SOCIAL_MEDIA_PACKAGES: StandardPricingCard[] = [
  {
    id: 'social-standard',
    serviceName: 'Social Media Design',
    name: 'Single Standard Post',
    price: { pkrMin: 700, usdMin: 8 },
    deliverables: [
      'Clean professional layout',
      'Typography and image arrangement',
      'Brand colors',
      'Platform-ready export',
    ],
  },
  {
    id: 'social-premium',
    serviceName: 'Social Media Design',
    name: 'Single Premium Post',
    price: { pkrMin: 1000, pkrMax: 1500, usdMin: 12, usdMax: 18 },
    deliverables: [
      'Custom creative concept',
      'Advanced image editing',
      'Professional typography',
      'Premium visual hierarchy',
      'Advanced visual effects',
    ],
  },
  {
    id: 'social-carousel',
    serviceName: 'Social Media Design',
    name: '5-Slide Carousel',
    price: { pkrMin: 2500, pkrMax: 3500, usdMin: 30, usdMax: 45 },
    featured: true,
    deliverables: [
      'Five connected slides',
      'Custom cover slide',
      'Content slides',
      'Consistent design system',
      'Final CTA slide',
      'Instagram-ready format',
    ],
  },
  {
    id: 'social-bundle-5',
    serviceName: 'Social Media Design',
    name: '5 Posts Bundle',
    price: { pkrMin: 3000, usdMin: 35 },
    description: 'Five professionally designed social media posts.',
    deliverables: [
      '5 custom-designed social media posts',
      'Consistent brand visual language',
      'Platform-ready high-resolution exports',
    ],
  },
  {
    id: 'social-bundle-12',
    serviceName: 'Social Media Design',
    name: '12 Posts Bundle',
    price: { pkrMin: 6000, usdMin: 70 },
    description: 'Twelve professionally designed social media posts.',
    deliverables: [
      '12 custom-designed social media posts',
      'Cohesive campaign feed structure',
      'Platform-ready high-resolution exports',
    ],
  },
];

// 4. Advertisement & Hypermotion
export interface VideoAdPackage {
  id: string;
  serviceName: string;
  name: string;
  duration: string;
  withoutVoiceover: DualPriceRange;
  withVoiceover: DualPriceRange;
  includes: string[];
  featured?: boolean;
}

export const VIDEO_AD_PACKAGES: VideoAdPackage[] = [
  {
    id: 'ad-basic',
    serviceName: 'Advertisement & Hypermotion',
    name: 'Basic Advertisement',
    duration: '20 Seconds',
    withoutVoiceover: { pkrMin: 1500, usdMin: 20 },
    withVoiceover: { pkrMin: 3000, usdMin: 35 },
    includes: [
      'Basic motion graphics',
      'Text animation',
      'Smooth transitions',
      'Background music',
      'Sound effects',
    ],
  },
  {
    id: 'ad-standard',
    serviceName: 'Advertisement & Hypermotion',
    name: 'Standard Advertisement',
    duration: '30 Seconds',
    withoutVoiceover: { pkrMin: 3000, usdMin: 40 },
    withVoiceover: { pkrMin: 5000, usdMin: 60 },
    includes: [
      'Custom animations',
      'Product highlights',
      'Engaging transitions',
      'Professional editing',
      'Sound design',
    ],
  },
  {
    id: 'ad-premium',
    serviceName: 'Advertisement & Hypermotion',
    name: 'Premium Hypermotion',
    duration: '45 Seconds',
    withoutVoiceover: { pkrMin: 5000, usdMin: 65 },
    withVoiceover: { pkrMin: 7000, usdMin: 90 },
    featured: true,
    includes: [
      'Advanced motion graphics',
      'Dynamic typography',
      'Cinematic transitions',
      'Layered animations',
      'Professional sound design',
    ],
  },
  {
    id: 'ad-advanced',
    serviceName: 'Advertisement & Hypermotion',
    name: 'Advanced Hypermotion',
    duration: '60 Seconds',
    withoutVoiceover: { pkrMin: 8000, usdMin: 100 },
    withVoiceover: { pkrMin: 10000, usdMin: 125 },
    includes: [
      'High-end motion graphics',
      'Complex animation sequences',
      'Advanced visual effects',
      'Cinematic sound design',
      'Detailed visual storytelling',
    ],
  },
];

// 5. UGC Advertisement
export const UGC_PACKAGE: StandardPricingCard & { note: string } = {
  id: 'ugc-review',
  serviceName: 'UGC Advertisement',
  name: 'UGC Product Review Ad',
  price: { pkrMin: 2000, usdMin: 30 },
  deliverables: [
    'Short product review-style video',
    'Natural product presentation',
    'Product-focused storytelling',
    'Engaging video editing',
    'Basic captions and subtitles',
    'Background music and sound effects',
  ],
  note: 'Creator/talent charges, product delivery and advanced production may cost extra.',
};

// 6. Custom Design Services
export const CUSTOM_DESIGN_SERVICES = [
  'Posters',
  'Flyers',
  'Menu Design',
  'Packaging',
  'Business Stationery',
  'Banners',
  'Custom Graphic Design',
];
