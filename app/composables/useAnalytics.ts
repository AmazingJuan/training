/**
 * Sends a custom or recommended event to Google Analytics 4 when loaded.
 * Safe no-op on SSR, on /intranet, or before gtag finishes initialising.
 */
export function trackEvent(name: string, params?: Record<string, string | number | boolean>) {
  if (!import.meta.client) return
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
  if (typeof gtag === 'function') gtag('event', name, params)
}
