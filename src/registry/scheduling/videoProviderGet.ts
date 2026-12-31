import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryVideoProvider } from "../generated/RegistryVideoProvider.js"
import { registryGet } from "../registryGet.js"
import { type VideoProviderGetOptions, videoProviderGetOptionsSchema } from "./videoProviderGetOptionsSchema.js"

export async function videoProviderGet(
  options: VideoProviderGetOptions,
): PromiseResult<JmapGetResponse<RegistryVideoProvider & { id: string }>> {
  const op = "videoProviderGet"
  const parsed = a.safeParse(videoProviderGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "VideoProvider", ...args })
}
