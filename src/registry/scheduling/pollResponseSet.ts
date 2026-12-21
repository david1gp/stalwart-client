import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type PollResponseSetOptions, pollResponseSetOptionsSchema } from "./pollResponseSetOptionsSchema.js"

/**
 * `x:PollResponse/set` — create, update and/or destroy objects. Requires
 * `sysPollResponseCreate`, `sysPollResponseUpdate` or `sysPollResponseDestroy`.
 * Any non-empty `notCreated`/`notUpdated`/`notDestroyed` entry makes the whole call a ResultErr
 * carrying the full SetResponse in `errorData`.
 */
export async function pollResponseSet(
  options: PollResponseSetOptions,
): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "pollResponseSet"
  const parsed = a.safeParse(pollResponseSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  const response = await registrySet({ config, objectType: "PollResponse", ...args })
  if (!response.success) return createResultError(op, response.errorMessage, response.errorData)
  return response
}
