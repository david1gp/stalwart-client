import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingManageResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingCancelOptions,
  visitorBookingCancelOptionsSchema,
} from "./visitorBookingCancelOptionsSchema.js"

/**
 * `POST /api/booking/cancel` — cancel a booking with its manage `token` (`crates/scheduling/src/booking/change.rs`).
 * Replies with the managed booking. Anonymous. `invalid` (400, field `reason`) for an unknown reason or a missing
 * one the page requires; `invalid` (400, field `message`) when the message is too long. `expired` (410) when the token lapsed.
 */
export async function visitorBookingCancel(
  options: VisitorBookingCancelOptions,
): VisitorSchedulingPromiseResult<VisitorBookingManageResponse> {
  const op = "visitorBookingCancel"
  const parsed = a.safeParse(visitorBookingCancelOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingManageResponse>({ config, endpoint: "booking/cancel", body, bearer })
}
