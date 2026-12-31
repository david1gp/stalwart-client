import type { RegistryEnumPollAnswer } from "../../registry/generated/RegistryEnumPollAnswer.js"
import type { RegistryEnumPollCloseReason } from "../../registry/generated/RegistryEnumPollCloseReason.js"
import type { RegistryEnumPollEditPolicy } from "../../registry/generated/RegistryEnumPollEditPolicy.js"
import type { RegistryEnumPollEmailMode } from "../../registry/generated/RegistryEnumPollEmailMode.js"
import type { RegistryEnumPollParticipation } from "../../registry/generated/RegistryEnumPollParticipation.js"
import type { RegistryEnumPollResponseStatus } from "../../registry/generated/RegistryEnumPollResponseStatus.js"
import type { RegistryEnumPollStatus } from "../../registry/generated/RegistryEnumPollStatus.js"
import type {
  VisitorBrand,
  VisitorChallenge,
  VisitorEmptyResponse,
  VisitorSignedIn,
} from "../VisitorSchedulingShared.js"

export type VisitorPollOption = {
  key: string
  start: number | null
  duration: number | null
  date: string | null
  description: string | null
  location: string | null
  revision: number
}

export type VisitorPollGrid = {
  startDate: string
  endDate: string
  dayStart: string
  dayEnd: string
  cellDuration: number
  meetingDuration: number | null
  revision: number
}

export type VisitorPollOutcome = {
  option: string | null
  start: number | null
  duration: number | null
  allDay: boolean
  location: string | null
  eventUid: string | null
  automatic: boolean
  message: string | null
  conference: { joinUrl: string } | null
}

export type VisitorPollInfo = {
  title: string
  description: string | null
  location: string | null
  hasConference: boolean
  organizer: { displayName: string; avatar: string | null }
  kind: "times" | "grid"
  options: VisitorPollOption[]
  grid: VisitorPollGrid | null
  timeZone: string
  lockTimeZone: boolean
  participation: RegistryEnumPollParticipation
  voterEmail: RegistryEnumPollEmailMode
  verifyEmail: boolean
  editPolicy: RegistryEnumPollEditPolicy
  allowIfNeedBe: boolean
  blankIsNo: boolean
  maxVotesPerVoter: number | null
  deadline: number | null
  allowComments: boolean
  tentativeHolds: boolean
  status: RegistryEnumPollStatus
  closeReason: RegistryEnumPollCloseReason | null
  statusMessage: string | null
  outcome: VisitorPollOutcome | null
  full: boolean
}

export type VisitorPollResponseRow = {
  id: string
  name: string | null
  email: string | null
  status: RegistryEnumPollResponseStatus
  required: boolean
  votes: Record<string, RegistryEnumPollAnswer>
  availability: string | null
  isOrganizer: boolean
}

export type VisitorPollCommentRow = {
  author: string
  text: string
  createdAt: number
  responseId: string | null
  isOrganizer: boolean
}

export type VisitorPollMe = {
  responseId: string
  token: string | null
  name: string | null
  email: string | null
  votes: Record<string, { answer: RegistryEnumPollAnswer; stale: boolean }>
  followVotes: boolean
  wantsReminders: boolean
  wantsFinal: boolean
  holds: boolean
  heldOptions: string[]
  status: RegistryEnumPollResponseStatus
  invited: boolean
}

export type VisitorPollPermissions = {
  vote: boolean
  editAll: boolean
  comment: boolean
  organizer: boolean
  delete: boolean
}

export type VisitorPollPage = {
  now: number
  canonicalPath: string | null
  poll: VisitorPollInfo
  responses: VisitorPollResponseRow[]
  comments: VisitorPollCommentRow[]
  me: VisitorPollMe | null
  signedIn: VisitorSignedIn | null
  permissions: VisitorPollPermissions
  challenge: VisitorChallenge | null
  brand?: VisitorBrand
}

export type VisitorPollVerifyView = {
  token: string
  expires: number
  email: string
  heldUntil: number
}

export type VisitorPollVoteResponse = {
  now: number
  responseId: string
  token: string | null
  status: RegistryEnumPollResponseStatus
  verify: VisitorPollVerifyView | null
}

export type VisitorPollCommentResponse = {
  now: number
  comments: VisitorPollCommentRow[]
}

export type VisitorPollPrefsResponse = {
  now: number
  title: string
  followVotes: boolean
  wantsReminders: boolean
  wantsFinal: boolean
  unsubscribed: boolean
  brand?: VisitorBrand
}

export type VisitorPollInviteOutcome = {
  email: string
  status: "sent" | "notSent" | "alreadyInvited" | "duplicate"
}

export type VisitorPollOrganizerPage = VisitorPollPage & {
  reminded?: number
  reason?: string
  invited?: VisitorPollInviteOutcome[]
}

export type VisitorPollOrganizerResponse = VisitorPollOrganizerPage | VisitorEmptyResponse
