import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { type CoreEchoOptions, coreEchoOptionsSchema } from "./coreEchoOptionsSchema.js"
import { jmapMethodCall } from "./jmapMethodCall.js"

export async function coreEcho(options: CoreEchoOptions): PromiseResult<Record<string, unknown>> {
  const op = "coreEcho"
  const parsed = a.safeParse(coreEchoOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return jmapMethodCall<Record<string, unknown>>({
    config: parsed.output.config,
    methodName: "Core/echo",
    arguments: (parsed.output.args ?? {}) as Record<string, unknown>,
  })
}
