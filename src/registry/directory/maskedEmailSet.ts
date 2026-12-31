import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type MaskedEmailSetOptions, maskedEmailSetOptionsSchema } from "./maskedEmailSetOptionsSchema.js"

export async function maskedEmailSet(options: MaskedEmailSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "maskedEmailSet"
  const parsed = a.safeParse(maskedEmailSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...rest } = parsed.output
  return registrySet({ config, objectType: "MaskedEmail" as const, ...rest })
}
