import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryMessagingGateway } from "../generated/RegistryMessagingGateway.js"
import { registryGet } from "../registryGet.js"
import {
  type MessagingGatewayGetOptions,
  messagingGatewayGetOptionsSchema,
} from "./messagingGatewayGetOptionsSchema.js"

export async function messagingGatewayGet(
  options: MessagingGatewayGetOptions,
): PromiseResult<JmapGetResponse<RegistryMessagingGateway>> {
  const op = "messagingGatewayGet"
  const parsed = a.safeParse(messagingGatewayGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "MessagingGateway", ...args })
}
