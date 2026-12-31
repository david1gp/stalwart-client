import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type SpamClassifierSetOptions, spamClassifierSetOptionsSchema } from "./spamClassifierSetOptionsSchema.js"

export async function spamClassifierSet(
  options: SpamClassifierSetOptions,
): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "spamClassifierSet"
  const parsed = a.safeParse(spamClassifierSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registrySet({ ...parsed.output, objectType: "SpamClassifier" })
}
