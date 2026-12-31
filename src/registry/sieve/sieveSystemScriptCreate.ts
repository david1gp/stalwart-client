import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import {
  type SieveSystemScriptCreateOptions,
  sieveSystemScriptCreateOptionsSchema,
} from "./sieveSystemScriptCreateOptionsSchema.js"

export async function sieveSystemScriptCreate(
  options: SieveSystemScriptCreateOptions,
): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "sieveSystemScriptCreate"
  const parsed = a.safeParse(sieveSystemScriptCreateOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, script, accountId } = parsed.output
  return registrySet({
    config,
    objectType: "SieveSystemScript",
    create: { script },
    ...(accountId !== undefined ? { accountId } : {}),
  })
}
