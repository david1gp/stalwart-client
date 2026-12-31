import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryEnterprise } from "../generated/RegistryEnterprise.js"
import { registryGet } from "../registryGet.js"
import { type EnterpriseGetOptions, enterpriseGetOptionsSchema } from "./enterpriseGetOptionsSchema.js"

export async function enterpriseGet(
  options: EnterpriseGetOptions,
): PromiseResult<JmapGetResponse<RegistryEnterprise & { id: string }>> {
  const op = "enterpriseGet"
  const parsed = a.safeParse(enterpriseGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "Enterprise" })
}
