import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type NetworkListenerSetOptions, networkListenerSetOptionsSchema } from "./networkListenerSetOptionsSchema.js"

export async function networkListenerSet(
  options: NetworkListenerSetOptions,
): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "networkListenerSet"
  const parsed = a.safeParse(networkListenerSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registrySet({ ...parsed.output, objectType: "NetworkListener" })
}
