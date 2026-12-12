import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryMessagingGateway } from "../generated/RegistryMessagingGateway.js"
import { registryGet } from "../registryGet.js"
import {
  type MessagingGatewayGetOptions,
  messagingGatewayGetOptionsSchema,
} from "./messagingGatewayGetOptionsSchema.js"

/**
 * `x:MessagingGateway/get` — fetch messaging gateways by id (enterprise-only).
 * A gateway is an account that sends text and chat messages (Twilio, HTTP SMS,
 * Telegram, Matrix, WhatsApp Cloud API, Slack) for alert channels.
 * Requires `sysMessagingGatewayGet`.
 */
export async function messagingGatewayGet(
  options: MessagingGatewayGetOptions,
): PromiseResult<JmapGetResponse<RegistryMessagingGateway>> {
  const op = "messagingGatewayGet"
  const parsed = a.safeParse(messagingGatewayGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "MessagingGateway", ...args })
}
