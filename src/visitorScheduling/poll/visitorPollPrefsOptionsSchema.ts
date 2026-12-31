import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorPollTokenSchema } from "./visitorPollSchemas.js"

export const visitorPollPrefsOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorPollTokenSchema,
  followVotes: a.optional(a.boolean()),
  wantsReminders: a.optional(a.boolean()),
  wantsFinal: a.optional(a.boolean()),
  mute: a.optional(a.boolean()),
  unsubscribeAll: a.optional(a.boolean()),
  lang: a.optional(a.string()),
})

export type VisitorPollPrefsOptions = a.InferInput<typeof visitorPollPrefsOptionsSchema>
