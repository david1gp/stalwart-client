import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

/**
 * Options for `visitorPowChallenge` (`PowRequest`). `action` is the protected action the challenge is for
 * (`PowAction`). `path` addresses the booking page (`hold`, `book`, `resend`) or the poll (`vote`, `comment`,
 * `recover`). `link` is the private invitation link, needed only when the booking page is not public.
 */
export const visitorPowChallengeOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: a.pipe(a.string(), a.minLength(1)),
  action: a.picklist(["hold", "book", "resend", "vote", "comment", "recover"]),
  link: a.optional(a.pipe(a.string(), a.minLength(1))),
})

export type VisitorPowChallengeOptions = a.InferInput<typeof visitorPowChallengeOptionsSchema>
