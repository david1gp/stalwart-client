import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type HttpLookupQueryOptions, httpLookupQueryOptionsSchema } from "./httpLookupQueryOptionsSchema.js"

export async function httpLookupQuery(options: HttpLookupQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "httpLookupQuery"
  const parsed = a.safeParse(httpLookupQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryQuery({ ...parsed.output, objectType: "HttpLookup" })
}
