import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { WellKnownRedirect } from "./WellKnownRedirect.js"
import { type WellKnownCaldavOptions, wellKnownCaldavOptionsSchema } from "./wellKnownCaldavOptionsSchema.js"

export async function wellKnownCaldav(options: WellKnownCaldavOptions): PromiseResult<WellKnownRedirect> {
  const op = "wellKnownCaldav"
  const parsed = a.safeParse(wellKnownCaldavOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return jmapHttpRequest({
    config: parsed.output.config,
    method: "GET",
    path: "/.well-known/caldav",
    responseType: "redirect",
  })
}
