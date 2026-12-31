import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistrySieveSystemScript } from "../generated/RegistrySieveSystemScript.js"
import { registryGet } from "../registryGet.js"
import {
  type SieveSystemScriptGetOptions,
  sieveSystemScriptGetOptionsSchema,
} from "./sieveSystemScriptGetOptionsSchema.js"

export async function sieveSystemScriptGet(
  options: SieveSystemScriptGetOptions,
): PromiseResult<JmapGetResponse<RegistrySieveSystemScript>> {
  const op = "sieveSystemScriptGet"
  const parsed = a.safeParse(sieveSystemScriptGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "SieveSystemScript" })
}
