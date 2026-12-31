import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingResendResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingResendOptions,
  visitorBookingResendOptionsSchema,
} from "./visitorBookingResendOptionsSchema.js"

export async function visitorBookingResend(
  options: VisitorBookingResendOptions,
): VisitorSchedulingPromiseResult<VisitorBookingResendResponse> {
  const op = "visitorBookingResend"
  const parsed = a.safeParse(visitorBookingResendOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingResendResponse>({ config, endpoint: "booking/resend", body, bearer })
}
