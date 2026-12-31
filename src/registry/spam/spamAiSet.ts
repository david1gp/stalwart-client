import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type SpamAiSetOptions, spamAiSetOptionsSchema } from "./spamAiSetOptionsSchema.js"

export async function spamAiSet(options: SpamAiSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "spamAiSet"
  const parsed = a.safeParse(spamAiSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registrySet({ ...parsed.output, objectType: "SpamAi" })
}
