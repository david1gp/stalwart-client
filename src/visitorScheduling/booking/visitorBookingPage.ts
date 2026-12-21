import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingPageResponse } from "./VisitorBookingPageView.js"
import { type VisitorBookingPageOptions, visitorBookingPageOptionsSchema } from "./visitorBookingPageOptionsSchema.js"

/**
 * `POST /api/booking/page` — read a booking profile (`type: "profile"`) or a bookable page (`type: "page"`)
 * by `path`, optionally with a private invitation `link` (`crates/scheduling/src/booking/page.rs`).
 * Anonymous; a signed-in visitor may pass `bearer`. Pages with `audience` `signedIn`/`organization` answer
 * `signInRequired` (401) without a valid bearer. Rate-limited.
 */
export async function visitorBookingPage(
  options: VisitorBookingPageOptions,
): VisitorSchedulingPromiseResult<VisitorBookingPageResponse> {
  const op = "visitorBookingPage"
  const parsed = a.safeParse(visitorBookingPageOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingPageResponse>({ config, endpoint: "booking/page", body, bearer })
}
