import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingPageResponse } from "./VisitorBookingPageView.js"
import { type VisitorBookingPageOptions, visitorBookingPageOptionsSchema } from "./visitorBookingPageOptionsSchema.js"

export async function visitorBookingPage(
  options: VisitorBookingPageOptions,
): VisitorSchedulingPromiseResult<VisitorBookingPageResponse> {
  const op = "visitorBookingPage"
  const parsed = a.safeParse(visitorBookingPageOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingPageResponse>({ config, endpoint: "booking/page", body, bearer })
}
