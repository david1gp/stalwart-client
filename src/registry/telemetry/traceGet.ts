import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryTrace } from "../generated/RegistryTrace.js"
import { registryGet } from "../registryGet.js"
import { type TraceGetOptions, traceGetOptionsSchema } from "./traceGetOptionsSchema.js"

export async function traceGet(options: TraceGetOptions): PromiseResult<JmapGetResponse<RegistryTrace>> {
  const op = "traceGet"
  const parsed = a.safeParse(traceGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "Trace", ...args })
}
