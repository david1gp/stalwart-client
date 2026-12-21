import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingEraseResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingManageOptions,
  visitorBookingManageOptionsSchema,
} from "./visitorBookingManageOptionsSchema.js"

/**
 * `POST /api/booking/erase` — delete the booker's personal data of a booking (`crates/scheduling/src/booking/change.rs`).
 * `deleted` is true when the data was removed. Anonymous; authorised by the manage `token`. Write-rate-limited on the server.
 */
export async function visitorBookingErase(
  options: VisitorBookingManageOptions,
): VisitorSchedulingPromiseResult<VisitorBookingEraseResponse> {
  const op = "visitorBookingErase"
  const parsed = a.safeParse(visitorBookingManageOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingEraseResponse>({ config, endpoint: "booking/erase", body, bearer })
}
