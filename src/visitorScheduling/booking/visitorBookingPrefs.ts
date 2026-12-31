import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingManageResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingPrefsOptions,
  visitorBookingPrefsOptionsSchema,
} from "./visitorBookingPrefsOptionsSchema.js"

export async function visitorBookingPrefs(
  options: VisitorBookingPrefsOptions,
): VisitorSchedulingPromiseResult<VisitorBookingManageResponse> {
  const op = "visitorBookingPrefs"
  const parsed = a.safeParse(visitorBookingPrefsOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingManageResponse>({ config, endpoint: "booking/prefs", body, bearer })
}
