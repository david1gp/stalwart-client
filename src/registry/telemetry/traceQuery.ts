import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type TraceQueryOptions, traceQueryOptionsSchema } from "./traceQueryOptionsSchema.js"

export async function traceQuery(options: TraceQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "traceQuery"
  const parsed = a.safeParse(traceQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "Trace", ...args })
}
