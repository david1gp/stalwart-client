import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import {
  type SpamTrainingSampleQueryOptions,
  spamTrainingSampleQueryOptionsSchema,
} from "./spamTrainingSampleQueryOptionsSchema.js"

export async function spamTrainingSampleQuery(
  options: SpamTrainingSampleQueryOptions,
): PromiseResult<JmapQueryResponse> {
  const op = "spamTrainingSampleQuery"
  const parsed = a.safeParse(spamTrainingSampleQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryQuery({ ...parsed.output, objectType: "SpamTrainingSample" })
}
