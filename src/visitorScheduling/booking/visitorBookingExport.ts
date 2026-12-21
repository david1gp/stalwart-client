import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorBookingExportResponse } from "./VisitorBookingResponses.js"
import {
  type VisitorBookingManageOptions,
  visitorBookingManageOptionsSchema,
} from "./visitorBookingManageOptionsSchema.js"

/**
 * `POST /api/booking/export` — the visitor's own copy of a booking's data with its history
 * (`crates/scheduling/src/booking/change.rs`, `ExportResponse`). Anonymous; authorised by the manage `token`.
 */
export async function visitorBookingExport(
  options: VisitorBookingManageOptions,
): VisitorSchedulingPromiseResult<VisitorBookingExportResponse> {
  const op = "visitorBookingExport"
  const parsed = a.safeParse(visitorBookingManageOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorBookingExportResponse>({ config, endpoint: "booking/export", body, bearer })
}
