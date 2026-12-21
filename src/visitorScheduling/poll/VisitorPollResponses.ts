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

/** One candidate time or day of a poll (`OptionView`). `start` and `duration` are set for `times` polls. */
export type VisitorPollOption = {
  key: string
  start: number | null
  duration: number | null
  date: string | null
  description: string | null
  location: string | null
  revision: number
}

/** Calendar grid of a `grid` poll (`GridView`). */
export type VisitorPollGrid = {
  startDate: string
  endDate: string
  dayStart: string
  dayEnd: string
  cellDuration: number
  meetingDuration: number | null
  revision: number
}

/** Result of a closed poll (`OutcomeView`). */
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

/** Poll details shown to everyone (`PollInfo`). */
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

/** One participant's response (`ResponseRow`). `votes` maps option key to answer. */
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

/** A comment on the poll (`CommentRow`). */
export type VisitorPollCommentRow = {
  author: string
  text: string
  createdAt: number
  responseId: string | null
  isOrganizer: boolean
}

/** The caller's own response, when identified (`Me`). `stale` means the option changed after the vote. */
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

/** What the caller may do on the poll (`Permissions`). */
export type VisitorPollPermissions = {
  vote: boolean
  editAll: boolean
  comment: boolean
  organizer: boolean
  delete: boolean
}

/** Poll page (`PollPage`) returned by `poll/get`. */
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

/** Verification step after a vote (`VerifyView`). `heldUntil` is set when the vote holds the slot. */
export type VisitorPollVerifyView = {
  token: string
  expires: number
  email: string
  heldUntil: number
}

/** Reply to `vote`, `verify` and `resend` (`VoteResponse`). */
export type VisitorPollVoteResponse = {
  now: number
  responseId: string
  token: string | null
  status: RegistryEnumPollResponseStatus
  verify: VisitorPollVerifyView | null
}

/** Reply to `comment`: the comments on the poll after the post. */
export type VisitorPollCommentResponse = {
  now: number
  comments: VisitorPollCommentRow[]
}

/** Reply to `prefs` (`PrefsResponse`). */
export type VisitorPollPrefsResponse = {
  now: number
  title: string
  followVotes: boolean
  wantsReminders: boolean
  wantsFinal: boolean
  unsubscribed: boolean
  brand?: VisitorBrand
}

/** Result of one invitation (`InviteOutcome`). */
export type VisitorPollInviteOutcome = {
  email: string
  status: "sent" | "notSent" | "alreadyInvited" | "duplicate"
}

/** Organizer action reply (`OrganizerPage`): the refreshed poll plus what the action did. */
export type VisitorPollOrganizerPage = VisitorPollPage & {
  reminded?: number
  reason?: string
  invited?: VisitorPollInviteOutcome[]
}

/** `poll/organizer` reply: the refreshed poll page, or an empty reply when the poll was deleted. */
export type VisitorPollOrganizerResponse = VisitorPollOrganizerPage | VisitorEmptyResponse
