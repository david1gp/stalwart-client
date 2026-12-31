import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { OAuthClientRegistration } from "./OAuthClientRegistration.js"
import {
  type OauthClientRegisterOptions,
  oauthClientRegisterOptionsSchema,
} from "./oauthClientRegisterOptionsSchema.js"

export async function oauthClientRegister(options: OauthClientRegisterOptions): PromiseResult<OAuthClientRegistration> {
  const op = "oauthClientRegister"
  const parsed = a.safeParse(oauthClientRegisterOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, redirectUris, clientName, scope, tokenEndpointAuthMethod, contacts, logoUri, anonymous } =
    parsed.output
  return jmapHttpRequest<OAuthClientRegistration>({
    config,
    method: "POST",
    path: "/auth/register",
    ...(anonymous === true ? { auth: false as const } : {}),
    body: {
      kind: "json",
      value: {
        redirect_uris: redirectUris,
        ...(clientName !== undefined ? { client_name: clientName } : {}),
        ...(scope !== undefined ? { scope } : {}),
        ...(tokenEndpointAuthMethod !== undefined ? { token_endpoint_auth_method: tokenEndpointAuthMethod } : {}),
        ...(contacts !== undefined ? { contacts } : {}),
        ...(logoUri !== undefined ? { logo_uri: logoUri } : {}),
      },
    },
  })
}
