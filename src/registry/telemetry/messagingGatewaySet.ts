import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import {
  type MessagingGatewaySetOptions,
  messagingGatewaySetOptionsSchema,
} from "./messagingGatewaySetOptionsSchema.js"

export async function messagingGatewaySet(
  options: MessagingGatewaySetOptions,
): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "messagingGatewaySet"
  const parsed = a.safeParse(messagingGatewaySetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  const response = await registrySet({ config, objectType: "MessagingGateway", ...args })
  if (!response.success) return createResultError(op, response.errorMessage, response.errorData)
  return response
}
