import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type MtaRouteQueryOptions, mtaRouteQueryOptionsSchema } from "./mtaRouteQueryOptionsSchema.js"

export async function mtaRouteQuery(options: MtaRouteQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "mtaRouteQuery"
  const parsed = a.safeParse(mtaRouteQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryQuery({ ...parsed.output, objectType: "MtaRoute" })
}
