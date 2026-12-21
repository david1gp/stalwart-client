import type { RegistryEnumBookingStatus } from "../../registry/generated/RegistryEnumBookingStatus.js"
import type { VisitorBrand } from "../VisitorSchedulingShared.js"

/** Booking summary shown to the visitor (`BookingView`). Times are Unix seconds. */
export type VisitorBookingView = {
  status: RegistryEnumBookingStatus
  start: number
  end: number
  previousStart: number | null
  timeZone: string | null
  locale: string | null
  pageName: string
  pagePath: string
  profile: {
    displayName: string
    avatar: string | null
    contactEmail: string | null
    contactPhone: string | null
    path: string
  }
  hosts: { displayName: string; email: string | null }[]
  resources: { displayName: string }[]
  location: { key: string; kind: string; label: string | null; value: string | null } | null
  conference: { joinUrl: string } | null
  bookerName: string
  bookerEmail: string
  bookerPhone: string | null
  guests: string[]
  answers: { key: string; label: string; values: string[] }[]
  note: string | null
  hostMessage: string | null
  suggestedTimes: number[]
  cancellation: { at: number; by: string; reason: string | null; message: string | null } | null
  emailReminders: boolean
  links: { label: string; url: string }[]
  uid: string | null
  seats: { taken: number; max: number; attendees?: string[] } | null
  purgeAt: number | null
}

/** Available slots (`SlotsResponse`). `fullSessions` is omitted when no session is full. */
export type VisitorBookingSlotsResponse = {
  now: number
  from: number
  to: number
  slots: { start: number; seats?: number; preferred?: boolean }[]
  fullDays: string[]
  fullSessions?: number[]
}

/** Temporary hold on a slot (`HoldResponse`). `hold` is the token to pass to `book` or `reschedule`. */
export type VisitorBookingHoldResponse = {
  now: number
  hold: string
  expires: number
  start: number
  end: number
  host: { displayName: string } | null
}

/** Verification step of a booking (`VerifyView`). `mode` is `code` or `link`. */
export type VisitorBookingVerifyView = {
  mode: string
  token?: string
  expires: number
}

/** Reply to `book`: status plus a manage link, a verification step, or the booking itself. */
export type VisitorBookingBookResponse = {
  now: number
  status: RegistryEnumBookingStatus
  manage: string | null
  verify: VisitorBookingVerifyView | null
  booking: VisitorBookingView | null
}

/** Reply to `verify`: the booking reply (flattened, when the code was accepted) plus the brand. */
export type VisitorBookingVerifyResponse = {
  now: number
  brand?: VisitorBrand
} & Partial<Omit<VisitorBookingBookResponse, "now">>

/** Reply to `resend`: `status` is present only with `check: true`. */
export type VisitorBookingResendResponse = {
  now: number
  status?: RegistryEnumBookingStatus
}

/** Managed booking reply (`ManageResponse`) for manage, reschedule, cancel and prefs. */
export type VisitorBookingManageResponse = {
  now: number
  booking: VisitorBookingView
  actions: {
    reschedule: boolean
    cancel: boolean
    lockedReason: string | null
    cutoffAt: number | null
    cancelReason: string
    cancellationPolicy: string | null
    durations: number[]
    optOut: boolean
  }
  brand?: VisitorBrand
}

/** Export of a booking's data, for the visitor (`ExportResponse`). */
export type VisitorBookingExportResponse = {
  now: number
  booking: VisitorBookingView
  createdAt: number
  verifiedAt: number | null
  consentAt: number | null
  history: { at: number; actor: string; action: string }[]
}

/** Erase reply (`EraseResponse`): `deleted` is true when the booking's personal data was removed. */
export type VisitorBookingEraseResponse = {
  now: number
  deleted: boolean
}

/** Busy intervals of the host calendar in the requested window (`BusyResponse`). */
export type VisitorBookingBusyResponse = {
  now: number
  busy: { start: number; end: number; tentative: boolean }[]
}
