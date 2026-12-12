import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import {
  type MessagingGatewayQueryOptions,
  messagingGatewayQueryOptionsSchema,
} from "./messagingGatewayQueryOptionsSchema.js"

/**
 * `x:MessagingGateway/query` — list messaging gateway ids (enterprise-only).
 * Standard registry filters (property equality and `Is*` comparisons).
 * Requires `sysMessagingGatewayQuery`.
 */
export async function messagingGatewayQuery(options: MessagingGatewayQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "messagingGatewayQuery"
  const parsed = a.safeParse(messagingGatewayQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "MessagingGateway", ...args })
}
