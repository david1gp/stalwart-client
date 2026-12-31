import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistrySieveUserScript } from "../generated/RegistrySieveUserScript.js"
import { registryGet } from "../registryGet.js"
import { type SieveUserScriptGetOptions, sieveUserScriptGetOptionsSchema } from "./sieveUserScriptGetOptionsSchema.js"

export async function sieveUserScriptGet(
  options: SieveUserScriptGetOptions,
): PromiseResult<JmapGetResponse<RegistrySieveUserScript>> {
  const op = "sieveUserScriptGet"
  const parsed = a.safeParse(sieveUserScriptGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "SieveUserScript" })
}
