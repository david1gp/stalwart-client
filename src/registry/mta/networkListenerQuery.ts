import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import {
  type NetworkListenerQueryOptions,
  networkListenerQueryOptionsSchema,
} from "./networkListenerQueryOptionsSchema.js"

export async function networkListenerQuery(options: NetworkListenerQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "networkListenerQuery"
  const parsed = a.safeParse(networkListenerQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryQuery({ ...parsed.output, objectType: "NetworkListener" })
}
