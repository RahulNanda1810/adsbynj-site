/** True when motion should be skipped: OS reduced-motion, or ?noanim=1 for QA screenshots. */
export function motionOff() {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || /[?&]noanim/.test(window.location.search)
}
