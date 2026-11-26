import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CountryCode,
  CountryOption,
  COUNTRIES,
  ExchangeRates,
  FALLBACK_EXCHANGE_RATES,
  getCachedExchangeRates,
  fetchLatestExchangeRates,
} from '../data/pricingData';

const STORAGE_KEY = 'talha_selected_country_v1';

interface CountryContextValue {
  country: CountryOption;
  countryCode: CountryCode;
  setCountryCode: (code: CountryCode, persist?: boolean) => void;
  rates: ExchangeRates;
  isDetecting: boolean;
  detectedSuggestion: CountryOption | null;
  showConfirmPopup: boolean;
  confirmCountry: (code?: CountryCode) => void;
  dismissPopup: () => void;
}

const CountryContext = createContext<CountryContextValue | null>(null);

function mapIsoToSupportedCountry(iso?: string): CountryCode {
  const code = (iso || '').toUpperCase();
  if (code === 'PK') return 'PK';
  if (code === 'GB' || code === 'UK') return 'GB';
  if (code === 'AE') return 'AE';
  return 'US';
}

function inferFromTimezone(): CountryCode | null {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.includes('Karachi')) return 'PK';
    if (tz.includes('Dubai') || tz.includes('Abu_Dhabi')) return 'AE';
    if (tz.includes('London')) return 'GB';
  } catch {
    // Ignore
  }
  return null;
}

export const CountryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [countryCode, setCountryCodeState] = useState<CountryCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as CountryCode | null;
      if (saved && COUNTRIES[saved]) {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return inferFromTimezone() || 'US';
  });

  const [rates, setRates] = useState<ExchangeRates>(() => getCachedExchangeRates());
  const [isDetecting, setIsDetecting] = useState<boolean>(false);
  const [detectedSuggestion, setDetectedSuggestion] = useState<CountryOption | null>(null);
  const [showConfirmPopup, setShowConfirmPopup] = useState<boolean>(false);

  // Fetch live USD -> GBP / AED exchange rates on mount
  useEffect(() => {
    let active = true;
    fetchLatestExchangeRates()
      .then((latest) => {
        if (active && latest) {
          setRates(latest);
        }
      })
      .catch(() => {
        if (active) setRates(FALLBACK_EXCHANGE_RATES);
      });
    return () => {
      active = false;
    };
  }, []);

  // First-visit IP-based geolocation detection
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      // Ignore
    }

    // Already confirmed / chosen on previous visit
    if (saved && COUNTRIES[saved as CountryCode]) {
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);

    setIsDetecting(true);

    fetch('https://ipapi.co/json/', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Geo failed');
        return res.json();
      })
      .then((data) => {
        clearTimeout(timeout);
        if (cancelled) return;
        const suggestedCode = mapIsoToSupportedCountry(data?.country_code);
        setCountryCodeState(suggestedCode);
        setDetectedSuggestion(COUNTRIES[suggestedCode]);
        setShowConfirmPopup(true);
      })
      .catch(() => {
        clearTimeout(timeout);
        if (cancelled) return;
        // Detection failed: never force selection. Use timezone hint if available, or default gracefully.
        const tzHint = inferFromTimezone();
        if (tzHint) {
          setCountryCodeState(tzHint);
        }
      })
      .finally(() => {
        if (!cancelled) setIsDetecting(false);
      });

    return () => {
      cancelled = true;
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const setCountryCode = useCallback((code: CountryCode, persist = true) => {
    if (!COUNTRIES[code]) return;
    setCountryCodeState(code);
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch {
        // Ignore
      }
    }
  }, []);

  const confirmCountry = useCallback(
    (overrideCode?: CountryCode) => {
      const target = overrideCode || countryCode;
      setCountryCode(target, true);
      setShowConfirmPopup(false);
    },
    [countryCode, setCountryCode]
  );

  const dismissPopup = useCallback(() => {
    setShowConfirmPopup(false);
  }, []);

  const value: CountryContextValue = {
    country: COUNTRIES[countryCode],
    countryCode,
    setCountryCode,
    rates,
    isDetecting,
    detectedSuggestion,
    showConfirmPopup,
    confirmCountry,
    dismissPopup,
  };

  return <CountryContext.Provider value={value}>{children}</CountryContext.Provider>;
};

export function useCountry(): CountryContextValue {
  const ctx = useContext(CountryContext);
  if (!ctx) {
    throw new Error('useCountry must be used inside a CountryProvider');
  }
  return ctx;
}
