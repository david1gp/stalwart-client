import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingVerifyResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingVerifyOptions,
  visitorBookingVerifyOptionsSchema,
} from "./visitorBookingVerifyOptionsSchema.js"

export async function visitorBookingVerify(
  options: VisitorBookingVerifyOptions,
): VisitorSchedulingPromiseResult<VisitorBookingVerifyResponse> {
  const op = "visitorBookingVerify"
  const parsed = a.safeParse(visitorBookingVerifyOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingVerifyResponse>({ config, endpoint: "booking/verify", body, bearer })
}
