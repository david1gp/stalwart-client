import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import {
  type SieveUserScriptQueryOptions,
  sieveUserScriptQueryOptionsSchema,
} from "./sieveUserScriptQueryOptionsSchema.js"

export async function sieveUserScriptQuery(options: SieveUserScriptQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "sieveUserScriptQuery"
  const parsed = a.safeParse(sieveUserScriptQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryQuery({ ...parsed.output, objectType: "SieveUserScript" })
}
