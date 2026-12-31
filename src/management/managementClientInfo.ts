import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { ManagementClientInfoResponse } from "./ManagementClientInfoResponse.js"
import {
  type ManagementClientInfoOptions,
  managementClientInfoOptionsSchema,
} from "./managementClientInfoOptionsSchema.js"

export async function managementClientInfo(
  options: ManagementClientInfoOptions,
): PromiseResult<ManagementClientInfoResponse> {
  const op = "managementClientInfo"
  const parsed = a.safeParse(managementClientInfoOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return jmapHttpRequest<ManagementClientInfoResponse>({
    config: parsed.output.config,
    method: "GET",
    path: `/api/auth/client?${parsed.output.query}`,
    auth: false,
  })
}
