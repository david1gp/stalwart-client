import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

/** Longest authorization code accepted (`MAX_CODE_LEN`). */
const VISITOR_SIGNIN_CODE_MAX_LENGTH = 2048

/**
 * PKCE code verifier (RFC 7636): 43 to 128 characters from `A-Z a-z 0-9 - . _ ~` (`is_code_verifier`).
 */
export const visitorSigninVerifierSchema = a.pipe(
  a.string(),
  a.minLength(43),
  a.maxLength(128),
  a.regex(/^[A-Za-z0-9._~-]+$/),
)

/**
 * Options for `visitorSigninToken` (`TokenRequest`). Exchanges the external provider's authorization `code` for an
 * access token the visitor sends as `Authorization: Bearer`. `verifier` is the PKCE code verifier that matches the
 * challenge sent to the provider. `iss` is the issuer from the redirect, checked against the provider when present.
 * Anonymous; the admin credentials are never sent. Rejected codes answer `expired` (410).
 */
export const visitorSigninTokenOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  email: a.pipe(a.string(), a.minLength(1)),
  code: a.pipe(a.string(), a.minLength(1), a.maxLength(VISITOR_SIGNIN_CODE_MAX_LENGTH)),
  verifier: visitorSigninVerifierSchema,
  iss: a.optional(a.string()),
})

export type VisitorSigninTokenOptions = a.InferInput<typeof visitorSigninTokenOptionsSchema>
