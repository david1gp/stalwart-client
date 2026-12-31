import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { bodyOmitUndefined } from "../client/bodyOmitUndefined.js"
import { stalwartMethodCall } from "../client/stalwartMethodCall.js"
import type { JmapGetResponse } from "../jmap/jmapGetResponse.js"
import type { PushSubscription } from "./PushSubscription.js"
import {
  type PushSubscriptionGetOptions,
  pushSubscriptionGetOptionsSchema,
} from "./pushSubscriptionGetOptionsSchema.js"

export async function pushSubscriptionGet(
  options: PushSubscriptionGetOptions,
): PromiseResult<JmapGetResponse<PushSubscription>> {
  const op = "pushSubscriptionGet"
  const parsed = a.safeParse(pushSubscriptionGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return stalwartMethodCall<JmapGetResponse<PushSubscription>>({
    config: parsed.output.config,
    methodName: "PushSubscription/get",
    arguments: bodyOmitUndefined({
      accountId: parsed.output.accountId ?? parsed.output.config.accountId,
      ids: parsed.output.ids,
      properties: parsed.output.properties,
    }),
  })
}
