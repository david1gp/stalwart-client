import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type MtaTlsStrategySetOptions, mtaTlsStrategySetOptionsSchema } from "./mtaTlsStrategySetOptionsSchema.js"

export async function mtaTlsStrategySet(
  options: MtaTlsStrategySetOptions,
): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "mtaTlsStrategySet"
  const parsed = a.safeParse(mtaTlsStrategySetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registrySet({ ...parsed.output, objectType: "MtaTlsStrategy" })
}
