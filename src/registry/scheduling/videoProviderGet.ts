import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryVideoProvider } from "../generated/RegistryVideoProvider.js"
import { registryGet } from "../registryGet.js"
import { type VideoProviderGetOptions, videoProviderGetOptionsSchema } from "./videoProviderGetOptionsSchema.js"

/**
 * `x:VideoProvider/get` — fetch by id (or all). Defines a video conferencing service that creates meeting rooms for bookings and finalized polls. Invitations carry a stable server link that sends hosts and guests to the room with their own role.
 * Requires `sysVideoProviderGet`.
 */
export async function videoProviderGet(
  options: VideoProviderGetOptions,
): PromiseResult<JmapGetResponse<RegistryVideoProvider & { id: string }>> {
  const op = "videoProviderGet"
  const parsed = a.safeParse(videoProviderGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "VideoProvider", ...args })
}
