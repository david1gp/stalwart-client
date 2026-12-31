import type { RegistryEnumBookingAudience } from "../../registry/generated/RegistryEnumBookingAudience.js"
import type { RegistryEnumBookingReasonMode } from "../../registry/generated/RegistryEnumBookingReasonMode.js"
import type { VisitorBrand, VisitorChallenge, VisitorSignedIn } from "../VisitorSchedulingShared.js"

export type VisitorBookingMember = {
  displayName: string
  avatar: string | null
}

export type VisitorBookingProfileInfo = {
  kind: string
  displayName: string
  avatar: string | null
  languages: string[]
  contactEmail: string | null
  paused: boolean
  pausedUntil: number | null
  pauseMessage: string | null
  members: VisitorBookingMember[]
}

export type VisitorBookingPageSummary = {
  path: string
  name: string
  description: string | null
  category: string | null
  kind: string
  durations: number[]
  locations: { kind: string }[]
  audience: RegistryEnumBookingAudience
  access: "allowed" | "signInRequired" | "forbidden"
  enabled: boolean
}

export type VisitorBookingProfileView = {
  type: "profile"
  canonicalPath: string | null
  profile: VisitorBookingProfileInfo
  pages: VisitorBookingPageSummary[]
  signedIn: VisitorSignedIn | null
  challenge: VisitorChallenge | null
  brand?: VisitorBrand
}

export type VisitorBookingHostView = {
  displayName: string
  avatar: string | null
  role: string
}

export type VisitorBookingResourceView = {
  id: number
  displayName: string
  kind: string | null
}

export type VisitorBookingGroupView = {
  maxSeats: number
  showRemainingSeats: boolean
  lastSeatsThreshold: number | null
  showAttendees: boolean
}

export type VisitorBookingLocationView = {
  key: string
  kind: string
  label: string | null
  value?: string
  area?: string
}

export type VisitorBookingQuestionView = {
  key: string
  label: string
  kind: string
  required: boolean
  options: string[]
  placeholder: string | null
  help: string | null
  maxLength: number | null
}

export type VisitorBookingFormView = {
  questions: VisitorBookingQuestionView[]
  allowGuests: boolean
  maxGuests: number
  allowNote: boolean
  allowedDomains: string[]
  verifyEmail: string
  consentText: string | null
  requireTerms: boolean
  cancellationPolicy: string | null
  allowPrefill: boolean
}

export type VisitorBookingLimits = {
  name: number
  phone: number
  note: number
  answer: number
  cancelMessage: number
  email: number
  location: number
}

export type VisitorBookingChangesView = {
  allowReschedule: boolean
  allowCancel: boolean
  cancelReason: RegistryEnumBookingReasonMode
  changeCutoff: number | null
}

export type VisitorBookingLinkView = {
  label: string
  url: string
}

export type VisitorBookingPageInfo = {
  name: string
  description: string | null
  kind: string
  enabled: boolean
  paused: boolean
  pauseMessage: string | null
  hosts: VisitorBookingHostView[]
  resources: VisitorBookingResourceView[]
  allowResourceChoice: boolean
  group: VisitorBookingGroupView | null
  durations: number[]
  timeZone: string | null
  lockTimeZone: string | null
  startDate: string | null
  endDate: string | null
  horizonEnd: number
  showPreferredTimes: boolean
  locations: VisitorBookingLocationView[]
  form: VisitorBookingFormView
  limits: VisitorBookingLimits
  requireApproval: boolean
  approvalWindow: number
  changes: VisitorBookingChangesView
  links: VisitorBookingLinkView[]
  reminders: number[]
  holdDuration: number
}

export type VisitorBookingAnswerView = {
  key: string
  values: string[]
}

export type VisitorBookingPrivateLinkView = {
  recipientName: string | null
  recipientEmail: string | null
  message: string | null
  duration: number | null
  offeredTimes: number[]
  usesLeft: number | null
  prefill: VisitorBookingAnswerView[]
}

export type VisitorBookingPageView = {
  type: "page"
  canonicalPath: string | null
  profile: {
    displayName: string
    avatar: string | null
    languages: string[]
    contactEmail: string | null
    path: string
  }
  page: VisitorBookingPageInfo
  privateLink: VisitorBookingPrivateLinkView | null
  signedIn: VisitorSignedIn | null
  challenge: VisitorChallenge | null
  brand?: VisitorBrand
}

export type VisitorBookingPageResponse = {
  now: number
} & (VisitorBookingProfileView | VisitorBookingPageView)
