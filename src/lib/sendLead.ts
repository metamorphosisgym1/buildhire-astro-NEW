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
  form: "hire_now" | "booking_calculator" | "machine_page";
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

// Phones run 5am to 8pm Sydney time, 7 days.
export const outsidePhoneHours = () => {
  const hour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Australia/Sydney", hour: "2-digit", hourCycle: "h23" }).format(new Date()));
  return hour < 5 || hour >= 20;
};

// The line under the send button. Same promise as the thank you message.
export const CALL_BACK = "We call you back within 10 minutes, 5am to 8pm, 7 days.";

export const SEND_FAILED = "That did not send. Please call 1300 157 882.";

// Resolves true only when the function answers 200. An error reply, no network or no answer in
// 30 seconds (the function can take up to 24: two tries at GoHighLevel, then the backup email) resolves false, so the form can say so and stay filled in.
export async function sendLead(fields: LeadFields, eventId: string): Promise<boolean> {
  try {
    const request = fetch("/.netlify/functions/hire-now-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        ...fields,
        ...visitTracking(),
        page_url: window.location.href,
        event_id: eventId,
      }),
    }).then((response) => response.ok, () => false);
    const noAnswer = new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 30000));
    return await Promise.race([request, noAnswer]);
  } catch {
    return false;
  }
}

export const newEventId = () =>
  window.bhEventId?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
