import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type PollSetOptions, pollSetOptionsSchema } from "./pollSetOptionsSchema.js"

/**
 * `x:Poll/set` — create, update and/or destroy objects. Requires
 * `sysPollCreate`, `sysPollUpdate` or `sysPollDestroy`.
 * Any non-empty `notCreated`/`notUpdated`/`notDestroyed` entry makes the whole call a ResultErr
 * carrying the full SetResponse in `errorData`.
 */
export async function pollSet(options: PollSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "pollSet"
  const parsed = a.safeParse(pollSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  const response = await registrySet({ config, objectType: "Poll", ...args })
  if (!response.success) return createResultError(op, response.errorMessage, response.errorData)
  return response
}
