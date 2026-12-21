import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingBusyResponse } from "./VisitorBookingResponses.js"
import { type VisitorBookingBusyOptions, visitorBookingBusyOptionsSchema } from "./visitorBookingBusyOptionsSchema.js"

/**
 * `POST /api/booking/busy` — busy intervals of the signed-in host's calendar between `from` and `to`
 * (`crates/scheduling/src/booking/change.rs`, `busy_response`). The window is capped by the server's maximum slot
 * range. Requires a signed-in visitor (`bearer`); anonymous calls answer `signInRequired` (401). Rate-limited.
 */
export async function visitorBookingBusy(
  options: VisitorBookingBusyOptions,
): VisitorSchedulingPromiseResult<VisitorBookingBusyResponse> {
  const op = "visitorBookingBusy"
  const parsed = a.safeParse(visitorBookingBusyOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingBusyResponse>({ config, endpoint: "booking/busy", body, bearer })
}
