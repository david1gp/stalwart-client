type CalendarAlert = {
  when?: string
  trigger?: Record<string, unknown>
  offset?: string
  relativeTo?: "start" | "end"
  action?: "display" | "email"
  "@type"?: string
  [key: string]: unknown
}

export type Calendar = {
  id: string
  name?: string
  description?: string | null
  color?: string
  sortOrder?: number
  isSubscribed?: boolean
  isVisible?: boolean
  isDefault?: boolean
  includeInAvailability?: "all" | "attending" | "none"
  defaultAlertsWithTime?: readonly CalendarAlert[] | null
  defaultAlertsWithoutTime?: readonly CalendarAlert[] | null
  timeZone?: string | null
  shareWith?: Record<string, readonly string[]>
  myRights?: Record<string, boolean>
  metadata?: Record<string, unknown>
  privateMetadata?: Record<string, unknown>
  [key: string]: unknown
}
