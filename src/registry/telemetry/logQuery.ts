import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type LogQueryOptions, logQueryOptionsSchema } from "./logQueryOptionsSchema.js"

export async function logQuery(options: LogQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "logQuery"
  const parsed = a.safeParse(logQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, filter, ...args } = parsed.output
  const filterEntries = Object.entries(filter ?? {}).filter(
    (entry): entry is [string, string] => entry[1] !== undefined,
  )
  return registryQuery({
    config,
    objectType: "Log",
    ...(filterEntries.length > 0 ? { filter: Object.fromEntries(filterEntries) } : {}),
    ...args,
  })
}
