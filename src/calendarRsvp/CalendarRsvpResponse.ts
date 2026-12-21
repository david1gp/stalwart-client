/**
 * One participant on an RSVP invitation (`RsvpParticipant`, `crates/groupware/src/calendar/itip.rs`).
 * `partstat` is omitted for the organizer; `name` is `null` when the participant has none.
 */
export type CalendarRsvpParticipant = {
  name: string | null
  email: string
  partstat?: string
  isOrganizer?: boolean
}

/**
 * Invitation details returned for a bare token (`RsvpInvitation`). `start` and `end` are
 * Unix timestamps in seconds; an all-day event starts at UTC midnight. `brand` is present
 * when the server could resolve the brand for the invitation's language.
 */
export type CalendarRsvpInvitation = {
  now: number
  kind: string
  summary?: string
  description?: string
  location?: string
  conference?: { value: string; url?: string | null }
  start: number
  end: number
  timeZone?: string | null
  allDay: boolean
  rrule?: string | null
  attendee: CalendarRsvpParticipant
  attendees: CalendarRsvpParticipant[]
  brand?: Record<string, unknown>
}

/** Reply recorded for a `partstat` request: the stored participation status. */
export type CalendarRsvpRecorded = {
  now: number
  recorded: string
}

/**
 * `POST /api/rsvp` reply (`RsvpReply`, untagged, `crates/http/src/api/mod.rs`): the invitation
 * for a bare token, or the recorded participation status. Errors are not a reply: they arrive as
 * a non-2xx `ResultErr` whose body carries `error` (`invalidLink`, `expired`, `notAvailable`, …).
 */
export type CalendarRsvpResponse = CalendarRsvpInvitation | CalendarRsvpRecorded
