import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingSlotsResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingSlotsOptions,
  visitorBookingSlotsOptionsSchema,
} from "./visitorBookingSlotsOptionsSchema.js"

export async function visitorBookingSlots(
  options: VisitorBookingSlotsOptions,
): VisitorSchedulingPromiseResult<VisitorBookingSlotsResponse> {
  const op = "visitorBookingSlots"
  const parsed = a.safeParse(visitorBookingSlotsOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingSlotsResponse>({ config, endpoint: "booking/slots", body, bearer })
}
