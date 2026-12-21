import * as a from "valibot"
import type { ResultErr } from "#result"
import type { VisitorSchedulingResultErr } from "./VisitorSchedulingShared.js"
import { visitorSchedulingErrorBodySchema } from "./visitorSchedulingErrorBodySchema.js"

const visitorSchedulingErrorJsonSchema = a.pipe(a.string(), a.parseJson(), visitorSchedulingErrorBodySchema)

/**
 * Adds the typed server error body to a failed visitor reply. The transport keeps the raw JSON in `errorData`
 * (and the HTTP status in `statusCode`); this parses that same JSON into `visitorError`. The failure stays a
 * `success: false` Result with unchanged `op`, `errorMessage`, `errorData` and `statusCode`. When the body is not
 * a visitor error body (transport failure, HTML page, empty body), the error is returned unchanged.
 */
export function visitorSchedulingErrorTyped(err: ResultErr): VisitorSchedulingResultErr {
  if (typeof err.errorData !== "string") return err
  const parsed = a.safeParse(visitorSchedulingErrorJsonSchema, err.errorData)
  if (!parsed.success) return err
  return { ...err, visitorError: parsed.output }
}
