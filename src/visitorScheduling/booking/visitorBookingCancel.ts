import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingManageResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingCancelOptions,
  visitorBookingCancelOptionsSchema,
} from "./visitorBookingCancelOptionsSchema.js"

export async function visitorBookingCancel(
  options: VisitorBookingCancelOptions,
): VisitorSchedulingPromiseResult<VisitorBookingManageResponse> {
  const op = "visitorBookingCancel"
  const parsed = a.safeParse(visitorBookingCancelOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingManageResponse>({ config, endpoint: "booking/cancel", body, bearer })
}
