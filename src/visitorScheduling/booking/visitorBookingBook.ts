import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingBookResponse } from "./VisitorBookingResponses.js"
import { type VisitorBookingBookOptions, visitorBookingBookOptionsSchema } from "./visitorBookingBookOptionsSchema.js"

export async function visitorBookingBook(
  options: VisitorBookingBookOptions,
): VisitorSchedulingPromiseResult<VisitorBookingBookResponse> {
  const op = "visitorBookingBook"
  const parsed = a.safeParse(visitorBookingBookOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingBookResponse>({ config, endpoint: "booking/book", body, bearer })
}
