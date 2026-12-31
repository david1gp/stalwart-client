import * as a from "valibot"
import { createResult, createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import { type OauthRevokeOptions, oauthRevokeOptionsSchema } from "./oauthRevokeOptionsSchema.js"

export async function oauthRevoke(options: OauthRevokeOptions): PromiseResult<{ revoked: true }> {
  const op = "oauthRevoke"
  const parsed = a.safeParse(oauthRevokeOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, token, clientId, clientSecret } = parsed.output
  const clientAuth = parsed.output.clientAuth ?? "none"
  const fields: Record<string, string> = { token }
  if (clientId !== undefined && clientAuth !== "client_secret_basic") fields.client_id = clientId
  if (clientSecret !== undefined && clientAuth === "client_secret_post") fields.client_secret = clientSecret
  const response = await jmapHttpRequest({
    config,
    method: "POST",
    path: "/auth/revoke",
    auth: false,
    responseType: "void",
    ...(clientAuth === "client_secret_basic" && clientId !== undefined
      ? {
          headers: {
            Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret ?? ""}`).toString("base64")}`,
          },
        }
      : {}),
    body: { kind: "form", value: fields },
  })
  if (!response.success) return response
  return createResult({ revoked: true as const })
}
