import * as a from "valibot"
import { createResult, createResultError } from "#result"
import { bodyOmitUndefined } from "../client/bodyOmitUndefined.js"
import type { StalwartClientConfig } from "../client/stalwartClientConfigSchema.js"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { VisitorSchedulingPromiseResult } from "./VisitorSchedulingShared.js"
import { visitorSchedulingErrorTyped } from "./visitorSchedulingErrorTyped.js"

const visitorSchedulingReplySchema = a.looseObject({ now: a.number() })

export async function visitorSchedulingRequest<T>(options: {
  config: StalwartClientConfig
  endpoint: string
  body: Record<string, unknown>
  bearer?: string
}): VisitorSchedulingPromiseResult<T> {
  const op = "visitorSchedulingRequest"
  const raw = await jmapHttpRequest({
    config: options.config,
    method: "POST",
    path: `/api/${options.endpoint}`,
    body: { kind: "json", value: bodyOmitUndefined(options.body) },
    responseType: "json",
    auth: false,
    ...(options.bearer === undefined ? {} : { headers: { Authorization: `Bearer ${options.bearer}` } }),
  })
  if (!raw.success) return visitorSchedulingErrorTyped(raw)
  const typed = a.safeParse(visitorSchedulingReplySchema, raw.data)
  if (!typed.success) {
    return createResultError(op, `Unexpected ${options.endpoint} response shape: ${a.summarize(typed.issues)}`)
  }
  return createResult(raw.data as T)
}
