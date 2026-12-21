import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingHoldResponse } from "./VisitorBookingResponses.js"
import { type VisitorBookingHoldOptions, visitorBookingHoldOptionsSchema } from "./visitorBookingHoldOptionsSchema.js"

/**
 * `POST /api/booking/hold` — place a temporary hold on a slot (`crates/scheduling/src/booking/hold.rs`).
 * The reply's `hold` token is passed to `visitorBookingBook` or `visitorBookingReschedule`. Anonymous;
 * `pow` solves the `hold` proof-of-work challenge when issued. Rate-limited.
 */
export async function visitorBookingHold(
  options: VisitorBookingHoldOptions,
): VisitorSchedulingPromiseResult<VisitorBookingHoldResponse> {
  const op = "visitorBookingHold"
  const parsed = a.safeParse(visitorBookingHoldOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingHoldResponse>({ config, endpoint: "booking/hold", body, bearer })
}
