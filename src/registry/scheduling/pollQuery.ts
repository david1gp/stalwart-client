import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type PollQueryOptions, pollQueryOptionsSchema } from "./pollQueryOptionsSchema.js"

/**
 * `x:Poll/query` — list ids. Standard registry filters (property equality and `Is*` comparisons).
 * Requires `sysPollQuery`.
 */
export async function pollQuery(options: PollQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "pollQuery"
  const parsed = a.safeParse(pollQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "Poll", ...args })
}
