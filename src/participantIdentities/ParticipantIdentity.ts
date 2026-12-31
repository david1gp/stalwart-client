export type ParticipantIdentity = {
  id: string
  name?: string
  calendarAddress?: string
  isDefault?: boolean
  [key: string]: unknown
}
