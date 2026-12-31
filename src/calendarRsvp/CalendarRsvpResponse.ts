export type CalendarRsvpParticipant = {
  name: string | null
  email: string
  partstat?: string
  isOrganizer?: boolean
}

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

export type CalendarRsvpRecorded = {
  now: number
  recorded: string
}

export type CalendarRsvpResponse = CalendarRsvpInvitation | CalendarRsvpRecorded
