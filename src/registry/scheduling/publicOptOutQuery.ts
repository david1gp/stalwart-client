import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type PublicOptOutQueryOptions, publicOptOutQueryOptionsSchema } from "./publicOptOutQueryOptionsSchema.js"

/**
 * `x:PublicOptOut/query` — list ids. Standard registry filters (property equality and `Is*` comparisons).
 * Requires `sysPublicOptOutQuery`.
 */
export async function publicOptOutQuery(options: PublicOptOutQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "publicOptOutQuery"
  const parsed = a.safeParse(publicOptOutQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "PublicOptOut", ...args })
}
