import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorPollNonNegativeIntSchema, visitorPollPathSchema } from "./visitorPollSchemas.js"

/**
 * Organizer actions (`OrganizerRequest.action`). Each action reads only the fields it needs:
 * `finalize` (`option` or `start`+`duration`, `invitees`, `optionalInvitees`, `extraInvitees`, `presetRsvp`,
 * `notifyOthers`, `message`, `calendarId`), `close` / `cancel` / `reopen` (`message`), `delete`,
 * `remind` (`responseIds`), `removeResponse` (`responseId`), `invite` (`emails`).
 */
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

/**
 * Options for `visitorPollOrganizer` (`OrganizerRequest`). Every action requires `bearer`, a signed-in organizer's
 * access token, and it is mandatory here: without it the server answers `signInRequired` (401). A signed-in account
 * that is not an organizer gets `forbidden` (403); only the creator may `delete`. `start` is Unix seconds, `duration`
 * is seconds.
 */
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
