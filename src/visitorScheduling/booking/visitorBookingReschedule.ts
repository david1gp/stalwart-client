import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingManageResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingRescheduleOptions,
  visitorBookingRescheduleOptionsSchema,
} from "./visitorBookingRescheduleOptionsSchema.js"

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
