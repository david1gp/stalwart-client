import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type DomainQueryOptions, domainQueryOptionsSchema } from "./domainQueryOptionsSchema.js"

export async function domainQuery(options: DomainQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "domainQuery"
  const parsed = a.safeParse(domainQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryQuery({ ...parsed.output, objectType: "Domain" })
}
