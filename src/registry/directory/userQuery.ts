import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type UserQueryOptions, userQueryOptionsSchema } from "./userQueryOptionsSchema.js"

export async function userQuery(options: UserQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "userQuery"
  const parsed = a.safeParse(userQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, filter, ...rest } = parsed.output
  return registryQuery({ config, objectType: "Account" as const, filter: { "@type": "User", ...filter }, ...rest })
}
