import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorPollTokenSchema } from "./visitorPollSchemas.js"

/**
 * Options for `visitorPollPrefs` (`PrefsRequest`). `token` is the edit or mailed prefs link. Omitted fields keep their
 * stored value. `mute` turns off votes, reminders and the final notice at once. `unsubscribeAll` is only honoured
 * for a mailed prefs link. `lang` picks the reply language. Anonymous.
 */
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
