import * as a from "valibot"
import { createResult, createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { OAuthLogoutResult } from "./OAuthLogoutResult.js"
import { type OauthLogoutOptions, oauthLogoutOptionsSchema } from "./oauthLogoutOptionsSchema.js"

export async function oauthLogout(options: OauthLogoutOptions): PromiseResult<OAuthLogoutResult> {
  const op = "oauthLogout"
  const parsed = a.safeParse(oauthLogoutOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, clientId, postLogoutRedirectUri, state, idTokenHint } = parsed.output
  const response = await jmapHttpRequest({
    config,
    method: "GET",
    path: "/auth/logout",
    auth: false,
    responseType: "redirect",
    query: {
      ...(clientId !== undefined ? { client_id: clientId } : {}),
      ...(postLogoutRedirectUri !== undefined ? { post_logout_redirect_uri: postLogoutRedirectUri } : {}),
      ...(state !== undefined ? { state } : {}),
      ...(idTokenHint !== undefined ? { id_token_hint: idTokenHint } : {}),
    },
  })
  if (response.success) return createResult({ ended: true as const, location: response.data.location })
  const loggedOutPage = /^Expected a redirect, got status (\d+)$/.exec(response.errorMessage)
  const status = loggedOutPage?.[1] === undefined ? Number.NaN : Number(loggedOutPage[1])
  if (status >= 200 && status < 300) return createResult({ ended: true as const })
  return createResultError(op, response.errorMessage, response.errorData)
}
