export interface AttributionData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  landingPage?: string;
}

const ATTRIBUTION_KEY = "krithik_attribution";
const ATTRIBUTION_KEYS: (keyof AttributionData)[] = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
];

function sendAnalyticsEvent(eventName: string, params: Record<string, string>) {
  if (typeof window === "undefined") return;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const win = window as any;
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID || "";
  const adsId = process.env.NEXT_PUBLIC_ADS_ID || "";
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-K3D3HRZG";

  if ((gtmId || ga4Id || adsId) && typeof win.gtag === "function") {
    win.gtag("event", eventName, params);
  }

  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({
    event: eventName,
    ...params,
  });
}

export function captureAttributionParams(): void {
  if (typeof window === "undefined") return;

  try {
    const urlParams = new URLSearchParams(window.location.search);
    const existing = getStoredAttribution();
    const updated: AttributionData = { ...existing };
    let changed = false;

    for (const key of ATTRIBUTION_KEYS) {
      const value = urlParams.get(key);
      if (value && value.trim()) {
        updated[key] = value.trim().slice(0, 150);
        changed = true;
      }
    }

    if (!updated.landingPage) {
      updated.landingPage = window.location.pathname;
      changed = true;
    }

    if (changed) {
      const serialized = JSON.stringify(updated);
      window.sessionStorage.setItem(ATTRIBUTION_KEY, serialized);
      document.cookie = `${ATTRIBUTION_KEY}=${encodeURIComponent(serialized)}; path=/; max-age=2592000; SameSite=Lax`;
    }
  } catch {
    // Ignore storage access errors in restricted browsers
  }
}

export function getStoredAttribution(): AttributionData {
  if (typeof window === "undefined") return {};

  try {
    const fromSession = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (fromSession) {
      return JSON.parse(fromSession) as AttributionData;
    }

    const cookieMatch = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${ATTRIBUTION_KEY}=`));
    if (cookieMatch) {
      const raw = decodeURIComponent(cookieMatch.split("=")[1] || "");
      return JSON.parse(raw) as AttributionData;
    }
  } catch {
    return {};
  }

  return {};
}

export function trackPhoneClick(location: string) {
  sendAnalyticsEvent("phone_click", {
    event_category: "engagement",
    event_label: location,
  });
}

export function trackWhatsAppClick(location: string) {
  sendAnalyticsEvent("whatsapp_click", {
    event_category: "engagement",
    event_label: location,
  });
}

export function trackFormSubmit(service: string, area: string) {
  const attribution = getStoredAttribution();
  sendAnalyticsEvent("form_submit", {
    event_category: "lead",
    service_slug: service,
    area_name: area,
    ...(attribution.utm_source ? { utm_source: attribution.utm_source } : {}),
    ...(attribution.utm_campaign ? { utm_campaign: attribution.utm_campaign } : {}),
    ...(attribution.gclid ? { gclid: attribution.gclid } : {}),
  });
}
