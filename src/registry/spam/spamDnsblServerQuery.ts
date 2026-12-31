import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import {
  type SpamDnsblServerQueryOptions,
  spamDnsblServerQueryOptionsSchema,
} from "./spamDnsblServerQueryOptionsSchema.js"

export async function spamDnsblServerQuery(options: SpamDnsblServerQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "spamDnsblServerQuery"
  const parsed = a.safeParse(spamDnsblServerQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryQuery({ ...parsed.output, objectType: "SpamDnsblServer" })
}
