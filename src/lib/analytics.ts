/**
 * Google Analytics 4 helpers. GA only loads when NEXT_PUBLIC_GA_ID is set (see layout.tsx),
 * so every call here is a safe no-op in development or before analytics is configured.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? ""

type Params = Record<string, string | number | boolean | undefined>

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return
  window.gtag("event", event, params)
}
