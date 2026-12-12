import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryBranding } from "../generated/RegistryBranding.js"
import { registryGet } from "../registryGet.js"
import { type BrandingGetOptions, brandingGetOptionsSchema } from "./brandingGetOptionsSchema.js"

/**
 * `x:Branding/get` — read the server-wide branding singleton (community edition).
 * Login, RSVP and other public pages and the emails the server sends use it as the
 * fallback for every tenant and domain that leaves a field empty. Requires `sysBrandingGet`.
 */
export async function brandingGet(
  options: BrandingGetOptions,
): PromiseResult<JmapGetResponse<RegistryBranding & { id: string }>> {
  const op = "brandingGet"
  const parsed = a.safeParse(brandingGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "Branding" })
}
