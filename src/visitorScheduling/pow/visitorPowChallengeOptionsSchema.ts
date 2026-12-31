import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

export const visitorPowChallengeOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: a.pipe(a.string(), a.minLength(1)),
  action: a.picklist(["hold", "book", "resend", "vote", "comment", "recover"]),
  link: a.optional(a.pipe(a.string(), a.minLength(1))),
})

export type VisitorPowChallengeOptions = a.InferInput<typeof visitorPowChallengeOptionsSchema>
