import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { ManagementLoginResponse } from "../management/ManagementLoginResponse.js"
import { type OauthDeviceApproveOptions, oauthDeviceApproveOptionsSchema } from "./oauthDeviceApproveOptionsSchema.js"

export async function oauthDeviceApprove(options: OauthDeviceApproveOptions): PromiseResult<ManagementLoginResponse> {
  const op = "oauthDeviceApprove"
  const parsed = a.safeParse(oauthDeviceApproveOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, accountName, accountSecret, code, consent, mfaToken } = parsed.output
  return jmapHttpRequest<ManagementLoginResponse>({
    config,
    method: "POST",
    path: "/api/auth",
    auth: false,
    body: {
      kind: "json",
      value: {
        type: "authDevice",
        accountName,
        accountSecret,
        code,
        ...(consent !== undefined ? { consent } : {}),
        ...(mfaToken !== undefined ? { mfaToken } : {}),
      },
    },
  })
}
