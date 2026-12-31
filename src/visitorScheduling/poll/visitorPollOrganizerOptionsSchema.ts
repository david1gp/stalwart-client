import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorPollNonNegativeIntSchema, visitorPollPathSchema } from "./visitorPollSchemas.js"

export const visitorPollOrganizerActionSchema = a.picklist([
  "finalize",
  "close",
  "reopen",
  "cancel",
  "delete",
  "remind",
  "removeResponse",
  "invite",
])

export const visitorPollOrganizerOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: visitorPollPathSchema,
  action: visitorPollOrganizerActionSchema,
  option: a.optional(a.string()),
  start: a.optional(a.pipe(a.number(), a.integer())),
  duration: a.optional(visitorPollNonNegativeIntSchema),
  invitees: a.optional(a.array(a.string())),
  optionalInvitees: a.optional(a.array(a.string())),
  extraInvitees: a.optional(a.array(a.string())),
  presetRsvp: a.optional(a.boolean()),
  notifyOthers: a.optional(a.boolean()),
  message: a.optional(a.string()),
  calendarId: a.optional(a.string()),
  responseIds: a.optional(a.array(a.string())),
  responseId: a.optional(a.string()),
  emails: a.optional(a.array(a.string())),
  bearer: a.pipe(a.string(), a.minLength(1)),
})

export type VisitorPollOrganizerOptions = a.InferInput<typeof visitorPollOrganizerOptionsSchema>
