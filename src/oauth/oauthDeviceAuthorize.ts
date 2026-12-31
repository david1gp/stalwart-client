import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { OAuthDeviceAuthorization } from "./OAuthDeviceAuthorization.js"
import {
  type OauthDeviceAuthorizeOptions,
  oauthDeviceAuthorizeOptionsSchema,
} from "./oauthDeviceAuthorizeOptionsSchema.js"

export async function oauthDeviceAuthorize(
  options: OauthDeviceAuthorizeOptions,
): PromiseResult<OAuthDeviceAuthorization> {
  const op = "oauthDeviceAuthorize"
  const parsed = a.safeParse(oauthDeviceAuthorizeOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, clientId, scope, nonce } = parsed.output
  return jmapHttpRequest<OAuthDeviceAuthorization>({
    config,
    method: "POST",
    path: "/auth/device",
    auth: false,
    body: {
      kind: "form",
      value: {
        client_id: clientId,
        ...(scope !== undefined ? { scope } : {}),
        ...(nonce !== undefined ? { nonce } : {}),
      },
    },
  })
}
