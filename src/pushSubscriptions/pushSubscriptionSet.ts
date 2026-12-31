import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { bodyOmitUndefined } from "../client/bodyOmitUndefined.js"
import { stalwartMethodCall } from "../client/stalwartMethodCall.js"
import { jmapSetErrorCheck } from "../jmap/jmapSetErrorCheck.js"
import type { JmapSetResponse } from "../jmap/jmapSetResponse.js"
import type { PushSubscription } from "./PushSubscription.js"
import {
  type PushSubscriptionSetOptions,
  pushSubscriptionSetOptionsSchema,
} from "./pushSubscriptionSetOptionsSchema.js"

export async function pushSubscriptionSet(
  options: PushSubscriptionSetOptions,
): PromiseResult<JmapSetResponse<PushSubscription>> {
  const op = "pushSubscriptionSet"
  const parsed = a.safeParse(pushSubscriptionSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const response = await stalwartMethodCall<JmapSetResponse<PushSubscription>>({
    config: parsed.output.config,
    methodName: "PushSubscription/set",
    arguments: bodyOmitUndefined({
      accountId: parsed.output.accountId ?? parsed.output.config.accountId,
      create: parsed.output.create,
      update: parsed.output.update,
      destroy: parsed.output.destroy,
    }),
  })
  if (!response.success) return response
  return jmapSetErrorCheck(op, response.data)
}
