import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type VideoProviderSetOptions, videoProviderSetOptionsSchema } from "./videoProviderSetOptionsSchema.js"

/**
 * `x:VideoProvider/set` — create, update and/or destroy objects. Requires
 * `sysVideoProviderCreate`, `sysVideoProviderUpdate` or `sysVideoProviderDestroy`.
 * Any non-empty `notCreated`/`notUpdated`/`notDestroyed` entry makes the whole call a ResultErr
 * carrying the full SetResponse in `errorData`.
 */
export async function videoProviderSet(
  options: VideoProviderSetOptions,
): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "videoProviderSet"
  const parsed = a.safeParse(videoProviderSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  const response = await registrySet({ config, objectType: "VideoProvider", ...args })
  if (!response.success) return createResultError(op, response.errorMessage, response.errorData)
  return response
}
