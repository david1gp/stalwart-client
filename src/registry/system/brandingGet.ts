import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryBranding } from "../generated/RegistryBranding.js"
import { registryGet } from "../registryGet.js"
import { type BrandingGetOptions, brandingGetOptionsSchema } from "./brandingGetOptionsSchema.js"

export async function brandingGet(
  options: BrandingGetOptions,
): PromiseResult<JmapGetResponse<RegistryBranding & { id: string }>> {
  const op = "brandingGet"
  const parsed = a.safeParse(brandingGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "Branding" })
}
