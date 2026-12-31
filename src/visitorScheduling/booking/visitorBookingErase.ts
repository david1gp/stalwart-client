import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingEraseResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingManageOptions,
  visitorBookingManageOptionsSchema,
} from "./visitorBookingManageOptionsSchema.js"

export async function visitorBookingErase(
  options: VisitorBookingManageOptions,
): VisitorSchedulingPromiseResult<VisitorBookingEraseResponse> {
  const op = "visitorBookingErase"
  const parsed = a.safeParse(visitorBookingManageOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingEraseResponse>({ config, endpoint: "booking/erase", body, bearer })
}
