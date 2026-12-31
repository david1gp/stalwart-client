import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import { type LiveMetricsTokenOptions, liveMetricsTokenOptionsSchema } from "./liveMetricsTokenOptionsSchema.js"

export async function liveMetricsToken(options: LiveMetricsTokenOptions): PromiseResult<string> {
  const op = "liveMetricsToken"
  const parsed = a.safeParse(liveMetricsTokenOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return jmapHttpRequest({
    config: parsed.output.config,
    method: "GET",
    path: "/api/token/metrics",
    responseType: "text",
  })
}
