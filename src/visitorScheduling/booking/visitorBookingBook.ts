import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingBookResponse } from "./VisitorBookingResponses.js"
import { type VisitorBookingBookOptions, visitorBookingBookOptionsSchema } from "./visitorBookingBookOptionsSchema.js"

/**
 * `POST /api/booking/book` — confirm a held slot with the booker's details (`crates/scheduling/src/booking/book.rs`).
 * The reply is `status` plus either a `verify` step (email code or link, `mode` `code`/`link`), a `manage` link,
 * or the `booking`. Anonymous; `pow` solves the `book` challenge when issued. Rate-limited.
 */
export async function visitorBookingBook(
  options: VisitorBookingBookOptions,
): VisitorSchedulingPromiseResult<VisitorBookingBookResponse> {
  const op = "visitorBookingBook"
  const parsed = a.safeParse(visitorBookingBookOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingBookResponse>({ config, endpoint: "booking/book", body, bearer })
}
