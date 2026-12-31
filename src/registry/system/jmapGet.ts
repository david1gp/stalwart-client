import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryJmap } from "../generated/RegistryJmap.js"
import { registryGet } from "../registryGet.js"
import { type JmapGetOptions, jmapGetOptionsSchema } from "./jmapGetOptionsSchema.js"

export async function jmapGet(options: JmapGetOptions): PromiseResult<JmapGetResponse<RegistryJmap & { id: string }>> {
  const op = "jmapGet"
  const parsed = a.safeParse(jmapGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "Jmap" })
}
