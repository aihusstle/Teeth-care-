declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    ttq?: {
      track?: (event: string, data?: Record<string, unknown>) => void;
    };
  }
}

export function trackLeadEvent(label: string, value?: number) {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {
        content_name: label,
        currency: 'AED',
        ...(typeof value === 'number' ? { value } : {}),
      });
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        event_label: label,
        currency: 'AED',
        ...(typeof value === 'number' ? { value } : {}),
      });
    }
    if (window.ttq && typeof window.ttq.track === 'function') {
      window.ttq.track('SubmitForm', {
        content_name: label,
      });
    }
  } catch {
    // Gracefully ignore blocked trackers / ad blockers
  }
}

export function trackContactEvent(channel: 'whatsapp' | 'map' | 'phone') {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Contact', { content_category: channel });
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'contact', { method: channel });
    }
    if (window.ttq && typeof window.ttq.track === 'function') {
      window.ttq.track('Contact', { content_type: channel });
    }
  } catch {
    // Gracefully ignore blocked trackers / ad blockers
  }
}
