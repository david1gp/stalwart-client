import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingBusyResponse } from "./VisitorBookingResponses.js"
import { type VisitorBookingBusyOptions, visitorBookingBusyOptionsSchema } from "./visitorBookingBusyOptionsSchema.js"

export async function visitorBookingBusy(
  options: VisitorBookingBusyOptions,
): VisitorSchedulingPromiseResult<VisitorBookingBusyResponse> {
  const op = "visitorBookingBusy"
  const parsed = a.safeParse(visitorBookingBusyOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingBusyResponse>({ config, endpoint: "booking/busy", body, bearer })
}
