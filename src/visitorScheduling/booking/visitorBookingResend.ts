import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingResendResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingResendOptions,
  visitorBookingResendOptionsSchema,
} from "./visitorBookingResendOptionsSchema.js"

/**
 * `POST /api/booking/resend` — send the verification code or link again (`crates/scheduling/src/booking/book.rs`).
 * `token` must be the verify token (not the manage token). `status` is present in the reply only when `check` is true.
 * Anonymous; `pow` solves the `resend` challenge when issued. Rate-limited: `rateLimited` (429) carries `retryAfter`
 * on `visitorError`.
 */
export async function visitorBookingResend(
  options: VisitorBookingResendOptions,
): VisitorSchedulingPromiseResult<VisitorBookingResendResponse> {
  const op = "visitorBookingResend"
  const parsed = a.safeParse(visitorBookingResendOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingResendResponse>({ config, endpoint: "booking/resend", body, bearer })
}
