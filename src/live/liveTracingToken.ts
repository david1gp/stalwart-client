import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import { type LiveTracingTokenOptions, liveTracingTokenOptionsSchema } from "./liveTracingTokenOptionsSchema.js"

export async function liveTracingToken(options: LiveTracingTokenOptions): PromiseResult<string> {
  const op = "liveTracingToken"
  const parsed = a.safeParse(liveTracingTokenOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return jmapHttpRequest({
    config: parsed.output.config,
    method: "GET",
    path: "/api/token/tracing",
    responseType: "text",
  })
}
