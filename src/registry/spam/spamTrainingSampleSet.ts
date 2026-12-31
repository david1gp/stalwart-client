import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import {
  type SpamTrainingSampleSetOptions,
  spamTrainingSampleSetOptionsSchema,
} from "./spamTrainingSampleSetOptionsSchema.js"

export async function spamTrainingSampleSet(
  options: SpamTrainingSampleSetOptions,
): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "spamTrainingSampleSet"
  const parsed = a.safeParse(spamTrainingSampleSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registrySet({ ...parsed.output, objectType: "SpamTrainingSample" })
}
