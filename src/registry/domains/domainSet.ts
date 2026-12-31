import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type DomainSetOptions, domainSetOptionsSchema } from "./domainSetOptionsSchema.js"

export async function domainSet(options: DomainSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "domainSet"
  const parsed = a.safeParse(domainSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registrySet({ ...parsed.output, objectType: "Domain" })
}
