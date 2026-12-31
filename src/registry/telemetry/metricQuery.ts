import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type MetricQueryOptions, metricQueryOptionsSchema } from "./metricQueryOptionsSchema.js"

export async function metricQuery(options: MetricQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "metricQuery"
  const parsed = a.safeParse(metricQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "Metric", ...args })
}
