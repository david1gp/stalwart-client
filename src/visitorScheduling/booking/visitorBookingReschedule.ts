import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingManageResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingRescheduleOptions,
  visitorBookingRescheduleOptionsSchema,
} from "./visitorBookingRescheduleOptionsSchema.js"

/**
 * `POST /api/booking/reschedule` — move a booking to the slot held by `hold` (`crates/scheduling/src/booking/change.rs`).
 * Replies with the managed booking (`ManageResponse`). Anonymous; authorised by `token` (manage) and the reschedule
 * `hold`. `pow` is the **`book`** proof-of-work (`PowAction::Book`), not the `hold` one. Subject to the page's `changes`
 * policy (`allowReschedule`, `changeCutoff`). `taken` (409) when the held slot is no longer free; `expired` (410) when
 * the hold has lapsed; `invalid` (400, field `reason`) when the reason is too long; `notAvailable` (404) for a hold that
 * is not a reschedule hold of this booking.
 */
export async function visitorBookingReschedule(
  options: VisitorBookingRescheduleOptions,
): VisitorSchedulingPromiseResult<VisitorBookingManageResponse> {
  const op = "visitorBookingReschedule"
  const parsed = a.safeParse(visitorBookingRescheduleOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingManageResponse>({
    config,
    endpoint: "booking/reschedule",
    body,
    bearer,
  })
}
