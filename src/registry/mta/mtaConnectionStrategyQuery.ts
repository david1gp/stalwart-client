import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import {
  type MtaConnectionStrategyQueryOptions,
  mtaConnectionStrategyQueryOptionsSchema,
} from "./mtaConnectionStrategyQueryOptionsSchema.js"

export async function mtaConnectionStrategyQuery(
  options: MtaConnectionStrategyQueryOptions,
): PromiseResult<JmapQueryResponse> {
  const op = "mtaConnectionStrategyQuery"
  const parsed = a.safeParse(mtaConnectionStrategyQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryQuery({ ...parsed.output, objectType: "MtaConnectionStrategy" })
}
