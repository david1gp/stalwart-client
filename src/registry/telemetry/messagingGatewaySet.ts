import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import {
  type MessagingGatewaySetOptions,
  messagingGatewaySetOptionsSchema,
} from "./messagingGatewaySetOptionsSchema.js"

/**
 * `x:MessagingGateway/set` — create, update and/or destroy messaging gateways (enterprise-only).
 * Requires `sysMessagingGatewayCreate`, `sysMessagingGatewayUpdate` or `sysMessagingGatewayDestroy`.
 *
 * Destroy is refused while an alert channel still uses the gateway: that id lands in
 * `notDestroyed` with type `objectIsLinked` and `linkedObjects` naming the alerts. Change or
 * remove those alerts first (`alertSet`). An update that would leave an alert without a kind
 * of message it needs is refused the same way with `invalidProperties`.
 * Any non-empty `notCreated`/`notUpdated`/`notDestroyed` entry makes the whole call a ResultErr
 * carrying the full SetResponse in `errorData`.
 */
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
