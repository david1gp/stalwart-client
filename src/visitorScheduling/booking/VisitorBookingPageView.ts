import type { RegistryEnumBookingAudience } from "../../registry/generated/RegistryEnumBookingAudience.js"
import type { RegistryEnumBookingReasonMode } from "../../registry/generated/RegistryEnumBookingReasonMode.js"
import type { VisitorBrand, VisitorChallenge, VisitorSignedIn } from "../VisitorSchedulingShared.js"

/** Profile member (`Member`). */
export type VisitorBookingMember = {
  displayName: string
  avatar: string | null
}

/** Public profile of a booking owner (`ProfileInfo`). */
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

/** One bookable page listed on a profile (`PageSummary`). `access` tells the visitor whether they may open it. */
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

/** Profile reply (`PageResponse::Profile`, `"type": "profile"`). */
export type VisitorBookingProfileView = {
  type: "profile"
  canonicalPath: string | null
  profile: VisitorBookingProfileInfo
  pages: VisitorBookingPageSummary[]
  signedIn: VisitorSignedIn | null
  challenge: VisitorChallenge | null
  brand?: VisitorBrand
}

/** Host shown on a page (`HostView`). `role` is `required` or `optional`. */
export type VisitorBookingHostView = {
  displayName: string
  avatar: string | null
  role: string
}

/** Bookable resource on a page (`ResourceView`); `id` is the index used by `resource` in slots and holds. */
export type VisitorBookingResourceView = {
  id: number
  displayName: string
  kind: string | null
}

/** Group booking capacity (`GroupView`). */
export type VisitorBookingGroupView = {
  maxSeats: number
  showRemainingSeats: boolean
  lastSeatsThreshold: number | null
  showAttendees: boolean
}

/** Meeting location choice offered on a page (`LocationView`). `value` and `area` are present only when asked for. */
export type VisitorBookingLocationView = {
  key: string
  kind: string
  label: string | null
  value?: string
  area?: string
}

/** One intake question (`QuestionView`). */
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

/** Booking form (`FormView`). */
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

/** Field length limits for the booking form (`Limits`). */
export type VisitorBookingLimits = {
  name: number
  phone: number
  note: number
  answer: number
  cancelMessage: number
  email: number
  location: number
}

/** Change policy of a page (`ChangesView`). `changeCutoff` is seconds before the start. */
export type VisitorBookingChangesView = {
  allowReschedule: boolean
  allowCancel: boolean
  cancelReason: RegistryEnumBookingReasonMode
  changeCutoff: number | null
}

/** Link shown to the visitor (`LinkView`). */
export type VisitorBookingLinkView = {
  label: string
  url: string
}

/** Page configuration (`PageInfo`). */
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

/** Answer prefilled from a private link (`AnswerView`). */
export type VisitorBookingAnswerView = {
  key: string
  values: string[]
}

/** Private (invitation) link details (`PrivateLinkView`), present when `link` was valid. */
export type VisitorBookingPrivateLinkView = {
  recipientName: string | null
  recipientEmail: string | null
  message: string | null
  duration: number | null
  offeredTimes: number[]
  usesLeft: number | null
  prefill: VisitorBookingAnswerView[]
}

/** Page reply (`PageResponse::Page`, `"type": "page"`). */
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

/** `POST /api/booking/page` reply: a profile listing or a bookable page, discriminated by `type`. */
export type VisitorBookingPageResponse = {
  now: number
} & (VisitorBookingProfileView | VisitorBookingPageView)
