import * as a from "valibot"
import type { ResultErr } from "#result"
import type { VisitorSchedulingResultErr } from "./VisitorSchedulingShared.js"
import { visitorSchedulingErrorBodySchema } from "./visitorSchedulingErrorBodySchema.js"

const visitorSchedulingErrorJsonSchema = a.pipe(a.string(), a.parseJson(), visitorSchedulingErrorBodySchema)

export function visitorSchedulingErrorTyped(err: ResultErr): VisitorSchedulingResultErr {
  if (typeof err.errorData !== "string") return err
  const parsed = a.safeParse(visitorSchedulingErrorJsonSchema, err.errorData)
  if (!parsed.success) return err
  return { ...err, visitorError: parsed.output }
}
