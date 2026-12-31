import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type MtaRouteSetOptions, mtaRouteSetOptionsSchema } from "./mtaRouteSetOptionsSchema.js"

export async function mtaRouteSet(options: MtaRouteSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "mtaRouteSet"
  const parsed = a.safeParse(mtaRouteSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registrySet({ ...parsed.output, objectType: "MtaRoute" })
}
