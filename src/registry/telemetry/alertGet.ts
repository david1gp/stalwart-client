import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryAlert } from "../generated/RegistryAlert.js"
import { registryGet } from "../registryGet.js"
import { type AlertGetOptions, alertGetOptionsSchema } from "./alertGetOptionsSchema.js"

export async function alertGet(options: AlertGetOptions): PromiseResult<JmapGetResponse<RegistryAlert>> {
  const op = "alertGet"
  const parsed = a.safeParse(alertGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "Alert", ...args })
}
