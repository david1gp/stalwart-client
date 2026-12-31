import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type SpamTagSetOptions, spamTagSetOptionsSchema } from "./spamTagSetOptionsSchema.js"

export async function spamTagSet(options: SpamTagSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "spamTagSet"
  const parsed = a.safeParse(spamTagSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registrySet({ ...parsed.output, objectType: "SpamTag" })
}
