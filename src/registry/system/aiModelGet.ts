import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryAiModel } from "../generated/RegistryAiModel.js"
import { registryGet } from "../registryGet.js"
import { type AiModelGetOptions, aiModelGetOptionsSchema } from "./aiModelGetOptionsSchema.js"

export async function aiModelGet(
  options: AiModelGetOptions,
): PromiseResult<JmapGetResponse<RegistryAiModel & { id: string }>> {
  const op = "aiModelGet"
  const parsed = a.safeParse(aiModelGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "AiModel" })
}
