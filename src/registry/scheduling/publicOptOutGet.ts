import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryPublicOptOut } from "../generated/RegistryPublicOptOut.js"
import { registryGet } from "../registryGet.js"
import { type PublicOptOutGetOptions, publicOptOutGetOptionsSchema } from "./publicOptOutGetOptionsSchema.js"

export async function publicOptOutGet(
  options: PublicOptOutGetOptions,
): PromiseResult<JmapGetResponse<RegistryPublicOptOut & { id: string }>> {
  const op = "publicOptOutGet"
  const parsed = a.safeParse(publicOptOutGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "PublicOptOut", ...args })
}
