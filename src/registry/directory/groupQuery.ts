import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type GroupQueryOptions, groupQueryOptionsSchema } from "./groupQueryOptionsSchema.js"

export async function groupQuery(options: GroupQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "groupQuery"
  const parsed = a.safeParse(groupQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, filter, ...rest } = parsed.output
  return registryQuery({ config, objectType: "Account" as const, filter: { "@type": "Group", ...filter }, ...rest })
}
