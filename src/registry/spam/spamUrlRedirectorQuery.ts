import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import {
  type SpamUrlRedirectorQueryOptions,
  spamUrlRedirectorQueryOptionsSchema,
} from "./spamUrlRedirectorQueryOptionsSchema.js"

export async function spamUrlRedirectorQuery(options: SpamUrlRedirectorQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "spamUrlRedirectorQuery"
  const parsed = a.safeParse(spamUrlRedirectorQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, filter, ...rest } = parsed.output
  return registryQuery({
    config,
    ...rest,
    objectType: "MemoryLookupKey",
    filter: { ...filter, namespace: "url-redirectors" },
  })
}
