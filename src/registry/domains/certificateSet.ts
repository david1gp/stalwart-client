import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type CertificateSetOptions, certificateSetOptionsSchema } from "./certificateSetOptionsSchema.js"

export async function certificateSet(options: CertificateSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "certificateSet"
  const parsed = a.safeParse(certificateSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registrySet({ ...parsed.output, objectType: "Certificate" })
}
