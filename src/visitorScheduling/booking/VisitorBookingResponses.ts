import type { RegistryEnumBookingStatus } from "../../registry/generated/RegistryEnumBookingStatus.js"
import type { VisitorBrand } from "../VisitorSchedulingShared.js"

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

export type VisitorBookingSlotsResponse = {
  now: number
  from: number
  to: number
  slots: { start: number; seats?: number; preferred?: boolean }[]
  fullDays: string[]
  fullSessions?: number[]
}

export type VisitorBookingHoldResponse = {
  now: number
  hold: string
  expires: number
  start: number
  end: number
  host: { displayName: string } | null
}

export type VisitorBookingVerifyView = {
  mode: string
  token?: string
  expires: number
}

export type VisitorBookingBookResponse = {
  now: number
  status: RegistryEnumBookingStatus
  manage: string | null
  verify: VisitorBookingVerifyView | null
  booking: VisitorBookingView | null
}

export type VisitorBookingVerifyResponse = {
  now: number
  brand?: VisitorBrand
} & Partial<Omit<VisitorBookingBookResponse, "now">>

export type VisitorBookingResendResponse = {
  now: number
  status?: RegistryEnumBookingStatus
}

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

export type VisitorBookingExportResponse = {
  now: number
  booking: VisitorBookingView
  createdAt: number
  verifiedAt: number | null
  consentAt: number | null
  history: { at: number; actor: string; action: string }[]
}

export type VisitorBookingEraseResponse = {
  now: number
  deleted: boolean
}

export type VisitorBookingBusyResponse = {
  now: number
  busy: { start: number; end: number; tentative: boolean }[]
}
