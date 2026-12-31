import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingManageResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingManageOptions,
  visitorBookingManageOptionsSchema,
} from "./visitorBookingManageOptionsSchema.js"

export async function visitorBookingManage(
  options: VisitorBookingManageOptions,
): VisitorSchedulingPromiseResult<VisitorBookingManageResponse> {
  const op = "visitorBookingManage"
  const parsed = a.safeParse(visitorBookingManageOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingManageResponse>({ config, endpoint: "booking/manage", body, bearer })
}
