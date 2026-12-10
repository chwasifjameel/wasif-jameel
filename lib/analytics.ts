declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  }
}

// Adds UTM parameters to links that point at Wasif's own ventures.
export function withUtm(url: string, campaign: string) {
  try {
    const u = new URL(url);
    u.searchParams.set('utm_source', 'wasifjameel.com');
    u.searchParams.set('utm_medium', 'referral');
    u.searchParams.set('utm_campaign', campaign);
    return u.toString();
  } catch {
    return url;
  }
}
