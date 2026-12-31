import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type MtaMilterSetOptions, mtaMilterSetOptionsSchema } from "./mtaMilterSetOptionsSchema.js"

export async function mtaMilterSet(options: MtaMilterSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "mtaMilterSet"
  const parsed = a.safeParse(mtaMilterSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registrySet({ ...parsed.output, objectType: "MtaMilter" })
}
