import * as a from "valibot"
import { createResult, createResultError } from "#result"
import { bodyOmitUndefined } from "../client/bodyOmitUndefined.js"
import type { StalwartClientConfig } from "../client/stalwartClientConfigSchema.js"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { VisitorSchedulingPromiseResult } from "./VisitorSchedulingShared.js"
import { visitorSchedulingErrorTyped } from "./visitorSchedulingErrorTyped.js"

const visitorSchedulingReplySchema = a.looseObject({ now: a.number() })

/**
 * Shared transport for the visitor-facing `POST /api/<endpoint>` routes (`crates/scheduling/src/api/mod.rs`).
 * These routes are anonymous: the admin credentials from `config` are never sent. A signed-in visitor
 * passes their own access token as `bearer` (`Authorization: Bearer …`), which the server reads
 * optionally. Every successful reply carries `now` (server clock, Unix seconds).
 *
 * A failed reply is a `success: false` Result whose `visitorError` holds the parsed error body
 * (`VisitorSchedulingResultErr`). `errorData` (raw JSON) and `statusCode` are kept as before.
 */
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
