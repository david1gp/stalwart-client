import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

const VISITOR_SIGNIN_CODE_MAX_LENGTH = 2048

export const visitorSigninVerifierSchema = a.pipe(
  a.string(),
  a.minLength(43),
  a.maxLength(128),
  a.regex(/^[A-Za-z0-9._~-]+$/),
)

export const visitorSigninTokenOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  email: a.pipe(a.string(), a.minLength(1)),
  code: a.pipe(a.string(), a.minLength(1), a.maxLength(VISITOR_SIGNIN_CODE_MAX_LENGTH)),
  verifier: visitorSigninVerifierSchema,
  iss: a.optional(a.string()),
})

export type VisitorSigninTokenOptions = a.InferInput<typeof visitorSigninTokenOptionsSchema>
