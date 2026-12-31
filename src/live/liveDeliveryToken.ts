import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import { type LiveDeliveryTokenOptions, liveDeliveryTokenOptionsSchema } from "./liveDeliveryTokenOptionsSchema.js"

export async function liveDeliveryToken(options: LiveDeliveryTokenOptions): PromiseResult<string> {
  const op = "liveDeliveryToken"
  const parsed = a.safeParse(liveDeliveryTokenOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return jmapHttpRequest({
    config: parsed.output.config,
    method: "GET",
    path: "/api/token/delivery",
    responseType: "text",
  })
}
