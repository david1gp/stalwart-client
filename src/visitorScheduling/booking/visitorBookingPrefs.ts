import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingManageResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingPrefsOptions,
  visitorBookingPrefsOptionsSchema,
} from "./visitorBookingPrefsOptionsSchema.js"

/**
 * `POST /api/booking/prefs` — update the visitor's reminder and opt-out preferences for a booking
 * (`crates/scheduling/src/booking/change.rs`). Replies with the managed booking. Anonymous; authorised by the manage `token`.
 */
export async function visitorBookingPrefs(
  options: VisitorBookingPrefsOptions,
): VisitorSchedulingPromiseResult<VisitorBookingManageResponse> {
  const op = "visitorBookingPrefs"
  const parsed = a.safeParse(visitorBookingPrefsOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingManageResponse>({ config, endpoint: "booking/prefs", body, bearer })
}
