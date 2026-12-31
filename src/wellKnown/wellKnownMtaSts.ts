import * as a from "valibot"
import { createResult, createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import { type WellKnownMtaStsOptions, wellKnownMtaStsOptionsSchema } from "./wellKnownMtaStsOptionsSchema.js"

export interface WellKnownMtaSts {
  policy: Record<string, string>
  raw: string
}

export async function wellKnownMtaSts(options: WellKnownMtaStsOptions): PromiseResult<WellKnownMtaSts> {
  const op = "wellKnownMtaSts"
  const parsed = a.safeParse(wellKnownMtaStsOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const raw = await jmapHttpRequest({
    config: parsed.output.config,
    method: "GET",
    path: "/.well-known/mta-sts.txt",
    responseType: "text",
    auth: false,
  })
  if (!raw.success) return raw
  const policy: Record<string, string> = {}
  for (const line of raw.data.split(/\r?\n/)) {
    const colon = line.indexOf(":")
    if (colon < 0) continue
    const key = line.slice(0, colon).trim()
    if (key === "") continue
    policy[key] = line.slice(colon + 1).trim()
  }
  return createResult({ policy, raw: raw.data })
}
