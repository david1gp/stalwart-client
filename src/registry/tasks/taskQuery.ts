import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type TaskQueryOptions, taskQueryOptionsSchema } from "./taskQueryOptionsSchema.js"

export async function taskQuery(options: TaskQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "taskQuery"
  const parsed = a.safeParse(taskQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryQuery({ ...parsed.output, objectType: "Task" })
}
