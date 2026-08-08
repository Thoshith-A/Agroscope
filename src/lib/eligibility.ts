/**
 * Government-scheme eligibility engine. Pure functions only — no React, no I/O.
 *
 * Land size and state are HARD GATES rather than merely weighted criteria: a
 * plain weighted sum scores a 0.5-acre farmer at ~79% against a 5-acre-minimum
 * scheme, which would render as "possible" when they are flatly ineligible. A
 * failed gate forces status "not-eligible" and caps the displayed score at 45,
 * while passing criteria still populate matched[] so the "why didn't I qualify"
 * card stays informative.
 */
import type { FarmerCategory } from "@/types/scheme";

/**
 * Official Indian holding bands. Boundaries resolve upward: exactly 2.5 acres is
 * small, exactly 5 is semi-medium, exactly 25 is medium.
 */
export function getFarmerCategory(landAcres: number): FarmerCategory {
  if (landAcres < 2.5) return "marginal";
  if (landAcres < 5) return "small";
  if (landAcres < 10) return "semi-medium";
  if (landAcres <= 25) return "medium";
  return "large";
}
