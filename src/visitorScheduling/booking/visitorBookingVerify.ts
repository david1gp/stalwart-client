import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingVerifyResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingVerifyOptions,
  visitorBookingVerifyOptionsSchema,
} from "./visitorBookingVerifyOptionsSchema.js"

/**
 * `POST /api/booking/verify` — confirm the booker's email with a code or a link (`crates/scheduling/src/booking/book.rs`).
 * When accepted, the reply is flattened with the booking reply (`status`, `manage`, `booking`), plus `brand`.
 * A wrong code answers `wrongCode` (400) with `attemptsLeft`; `expired` is 410. Anonymous. Rate-limited.
 */
export async function visitorBookingVerify(
  options: VisitorBookingVerifyOptions,
): VisitorSchedulingPromiseResult<VisitorBookingVerifyResponse> {
  const op = "visitorBookingVerify"
  const parsed = a.safeParse(visitorBookingVerifyOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingVerifyResponse>({ config, endpoint: "booking/verify", body, bearer })
}
