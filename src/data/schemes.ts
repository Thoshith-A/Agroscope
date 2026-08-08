/**
 * Seed dataset of Indian government agricultural schemes.
 *
 * ---------------------------------------------------------------------------
 * SWAPPING THE SEED DATA FOR A LIVE API
 * ---------------------------------------------------------------------------
 * The UI never imports this file. It calls `getSchemes()` from
 * "@/lib/eligibility", which is the only seam between data and rendering. To go
 * live:
 *
 *   1. Implement `fetchSchemesFromApi()` in src/lib/eligibility.ts — point it at
 *      your endpoint (or a scraper/web-search service) returning `Scheme[]`.
 *   2. Change the one line in `getSchemes()` to await it, keeping this array as
 *      the offline fallback so a failed request degrades instead of blanking
 *      the page.
 *   3. Validate the response against the `Scheme` type before returning. Field
 *      names are the contract; `landMaxAcres: Infinity` must survive transport —
 *      JSON has no Infinity, so send `null` or omit the field and map it back to
 *      Infinity on receipt. See the JSON note in `fetchSchemesFromApi()`.
 *
 * No component, filter, or scoring code changes when the source changes.
 *
 * ---------------------------------------------------------------------------
 * ACCURACY AND MAINTENANCE
 * ---------------------------------------------------------------------------
 * Schemes marked `verified: true` had their name, benefit and application URL
 * checked against an official source (india.gov.in, ministry or state portals)
 * on 2026-08-08. Unverified entries are realistic representations of scheme
 * families that exist, with plausible eligibility bands — treat their numbers as
 * illustrative. Every benefit figure in this file is INDICATIVE: real amounts
 * depend on state top-ups, category, funding windows and sanction. Always send
 * the farmer to `applicationUrl` to confirm.
 */
import type { Scheme } from "@/types/scheme";

export const SCHEMES: Scheme[] = [];
