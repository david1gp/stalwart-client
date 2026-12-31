import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type DnsServerQueryOptions, dnsServerQueryOptionsSchema } from "./dnsServerQueryOptionsSchema.js"

export async function dnsServerQuery(options: DnsServerQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "dnsServerQuery"
  const parsed = a.safeParse(dnsServerQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryQuery({ ...parsed.output, objectType: "DnsServer" })
}
