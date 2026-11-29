// Sends a website booking to the Netlify function hire-now-lead, which passes it to GoHighLevel
// (workflow HN-01) and emails a backup copy to Build Hire. Every booking form on the site uses this,
// so there is one route into GHL (WhatsApp retired, Chris 27 Nov 2026).

export const isAustralianMobile = (value: string) => /^(?:\+?61|0)4\d{8}$/.test(value.replace(/[\s()-]/g, ""));

// Ad click IDs and UTMs: kept for the whole visit, so a booking on a later page still says which
// ad (or none) brought the visitor. A new value in the address bar replaces the stored one.
// BaseHead.astro stores the same keys on every page load.
const TRACKING_KEYS = ["gclid", "gbraid", "wbraid", "fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;

function visitValue(params: URLSearchParams, key: string): string {
  const fromUrl = params.get(key) || "";
  try {
    if (fromUrl) sessionStorage.setItem(`bh_${key}`, fromUrl);
    return fromUrl || sessionStorage.getItem(`bh_${key}`) || "";
  } catch {
    return fromUrl;
  }
}

export function visitTracking(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return Object.fromEntries(TRACKING_KEYS.map((key) => [key, visitValue(params, key)]));
}

export type LeadFields = {
  form: "hire_now" | "booking_calculator";
  name: string;
  phone: string;
  email?: string;
  who?: string;
  machine: string;
  length: string;
  start_date?: string;
  end_date?: string;
  suburb?: string;
  job_type?: string;
  site_access?: string;
  found_us?: string;
  estimate?: string;
};

export function sendLead(fields: LeadFields, eventId: string) {
  try {
    fetch("/.netlify/functions/hire-now-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        ...fields,
        ...visitTracking(),
        page_url: window.location.href,
        event_id: eventId,
      }),
    }).catch(() => {});
  } catch {
    // Never let the CRM call stop the thank-you message showing.
  }
}

export const newEventId = () =>
  window.bhEventId?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
