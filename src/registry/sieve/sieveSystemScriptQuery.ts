import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import {
  type SieveSystemScriptQueryOptions,
  sieveSystemScriptQueryOptionsSchema,
} from "./sieveSystemScriptQueryOptionsSchema.js"

export async function sieveSystemScriptQuery(options: SieveSystemScriptQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "sieveSystemScriptQuery"
  const parsed = a.safeParse(sieveSystemScriptQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryQuery({ ...parsed.output, objectType: "SieveSystemScript" })
}
