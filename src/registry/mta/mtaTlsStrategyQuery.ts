import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import {
  type MtaTlsStrategyQueryOptions,
  mtaTlsStrategyQueryOptionsSchema,
} from "./mtaTlsStrategyQueryOptionsSchema.js"

export async function mtaTlsStrategyQuery(options: MtaTlsStrategyQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "mtaTlsStrategyQuery"
  const parsed = a.safeParse(mtaTlsStrategyQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryQuery({ ...parsed.output, objectType: "MtaTlsStrategy" })
}
