import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type PollResponseQueryOptions, pollResponseQueryOptionsSchema } from "./pollResponseQueryOptionsSchema.js"

/**
 * `x:PollResponse/query` — list ids. Standard registry filters (property equality and `Is*` comparisons).
 * Requires `sysPollResponseQuery`.
 */
export async function pollResponseQuery(options: PollResponseQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "pollResponseQuery"
  const parsed = a.safeParse(pollResponseQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "PollResponse", ...args })
}
