import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type SpamTrapQueryOptions, spamTrapQueryOptionsSchema } from "./spamTrapQueryOptionsSchema.js"

export async function spamTrapQuery(options: SpamTrapQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "spamTrapQuery"
  const parsed = a.safeParse(spamTrapQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, filter, ...rest } = parsed.output
  return registryQuery({
    config,
    ...rest,
    objectType: "MemoryLookupKey",
    filter: { ...filter, namespace: "spam-traps" },
  })
}
