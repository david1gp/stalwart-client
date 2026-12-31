import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { ManagementLoginResponse } from "./ManagementLoginResponse.js"
import { type ManagementLoginOptions, managementLoginOptionsSchema } from "./managementLoginOptionsSchema.js"

export async function managementLogin(options: ManagementLoginOptions): PromiseResult<ManagementLoginResponse> {
  const op = "managementLogin"
  const parsed = a.safeParse(managementLoginOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return jmapHttpRequest<ManagementLoginResponse>({
    config: parsed.output.config,
    method: "POST",
    path: "/api/auth",
    auth: false,
    body: { kind: "json", value: parsed.output.login },
  })
}
