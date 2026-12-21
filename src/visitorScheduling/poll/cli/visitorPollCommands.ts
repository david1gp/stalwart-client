import { buildCommand, buildRouteMap, type CommandContext } from "@stricli/core"
import { cliScalarFlagParams } from "../../../cli/cliScalarFlagParams.js"
import { visitorRunApi } from "../../cli/visitorRunApi.js"
import {
  type VisitorCliConfigFlags,
  visitorBearerFlag,
  visitorConfigFlagParams,
  visitorJsonFlag,
  visitorPowJsonFlag,
} from "../../cli/visitorSchedulingFlags.js"
import type { VisitorSchedulingPowSolution } from "../../visitorSchedulingPowSolutionSchema.js"
import { visitorPollComment } from "../visitorPollComment.js"
import { visitorPollGet } from "../visitorPollGet.js"
import { visitorPollOrganizer } from "../visitorPollOrganizer.js"
import type { VisitorPollOrganizerOptions } from "../visitorPollOrganizerOptionsSchema.js"
import { visitorPollPrefs } from "../visitorPollPrefs.js"
import { visitorPollRecover } from "../visitorPollRecover.js"
import { visitorPollResend } from "../visitorPollResend.js"
import { visitorPollVerify } from "../visitorPollVerify.js"
import { visitorPollVote } from "../visitorPollVote.js"
import type { VisitorPollVoteOptions } from "../visitorPollVoteOptionsSchema.js"

const getCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & { path: string; token?: string; lang?: string; bearer?: string },
  ) {
    await visitorRunApi(this, flags, (config) =>
      visitorPollGet({ config, path: flags.path, token: flags.token, lang: flags.lang, bearer: flags.bearer }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      path: cliScalarFlagParams.requiredString("Poll path, <organizer>/<slug>, e.g. alice/team-sync"),
      token: cliScalarFlagParams.optionalString("Edit link token of the caller's response"),
      lang: cliScalarFlagParams.optionalString("Language of the reply"),
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/poll/get — read a poll page by path" },
})

const voteCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & {
      path: string
      token?: string
      responseId?: string
      name?: string
      email?: string
      votesJson?: string
      availability?: string
      decline?: boolean
      followVotes?: boolean
      wantsReminders?: boolean
      wantsFinal?: boolean
      holds?: boolean
      locale?: string
      powJson?: string
      bearer?: string
    },
  ) {
    const op = "visitorPollVote"
    const votes = visitorJsonFlag<VisitorPollVoteOptions["votes"]>(op, "votesJson", flags.votesJson)
    const pow = visitorJsonFlag<VisitorSchedulingPowSolution>(op, "powJson", flags.powJson)
    await visitorRunApi(this, flags, (config) =>
      visitorPollVote({
        config,
        path: flags.path,
        token: flags.token,
        responseId: flags.responseId,
        name: flags.name,
        email: flags.email,
        votes,
        availability: flags.availability,
        decline: flags.decline,
        followVotes: flags.followVotes,
        wantsReminders: flags.wantsReminders,
        wantsFinal: flags.wantsFinal,
        holds: flags.holds,
        locale: flags.locale,
        pow,
        bearer: flags.bearer,
      }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      path: cliScalarFlagParams.requiredString("Poll path, <organizer>/<slug>"),
      token: cliScalarFlagParams.optionalString("Edit link token of an existing response"),
      responseId: cliScalarFlagParams.optionalString("Another response to edit, when the poll allows it"),
      name: cliScalarFlagParams.optionalString("Voter name"),
      email: cliScalarFlagParams.optionalString("Voter email"),
      votesJson: cliScalarFlagParams.optionalString('Answers per option key as JSON, e.g. {"o1":"yes","o2":"no"}'),
      availability: cliScalarFlagParams.optionalString("Encoded availability grid for grid polls"),
      decline: cliScalarFlagParams.optionalBoolean("Answer no to every option"),
      followVotes: cliScalarFlagParams.optionalBoolean("Follow vote changes by email"),
      wantsReminders: cliScalarFlagParams.optionalBoolean("Receive reminders"),
      wantsFinal: cliScalarFlagParams.optionalBoolean("Receive the final notice"),
      holds: cliScalarFlagParams.optionalBoolean("Hold the slot with a tentative calendar entry"),
      locale: cliScalarFlagParams.optionalString("Locale of emails, e.g. de-DE"),
      powJson: visitorPowJsonFlag,
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/poll/vote — cast, change or decline a vote" },
})

const verifyCommand = buildCommand({
  async func(this: CommandContext, flags: VisitorCliConfigFlags & { token: string; code?: string }) {
    await visitorRunApi(this, flags, (config) => visitorPollVerify({ config, token: flags.token, code: flags.code }))
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      token: cliScalarFlagParams.requiredString("Verify token from the vote reply"),
      code: cliScalarFlagParams.optionalString("Emailed code (omit when verifying by link)"),
    },
  },
  docs: { brief: "POST /api/poll/verify — confirm a vote with the emailed code" },
})

const resendCommand = buildCommand({
  async func(this: CommandContext, flags: VisitorCliConfigFlags & { token: string; powJson?: string }) {
    const pow = visitorJsonFlag<VisitorSchedulingPowSolution>("visitorPollResend", "powJson", flags.powJson)
    await visitorRunApi(this, flags, (config) => visitorPollResend({ config, token: flags.token, pow }))
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      token: cliScalarFlagParams.requiredString("Verify token of a response awaiting its code"),
      powJson: visitorPowJsonFlag,
    },
  },
  docs: { brief: "POST /api/poll/resend — send the verification code again" },
})

const commentCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & { path: string; token?: string; text: string; powJson?: string; bearer?: string },
  ) {
    const pow = visitorJsonFlag<VisitorSchedulingPowSolution>("visitorPollComment", "powJson", flags.powJson)
    await visitorRunApi(this, flags, (config) =>
      visitorPollComment({
        config,
        path: flags.path,
        token: flags.token,
        text: flags.text,
        pow,
        bearer: flags.bearer,
      }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      path: cliScalarFlagParams.requiredString("Poll path, <organizer>/<slug>"),
      token: cliScalarFlagParams.optionalString("Token of the caller's response, to tie the comment to it"),
      text: cliScalarFlagParams.requiredString("Comment text"),
      powJson: visitorPowJsonFlag,
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/poll/comment — post a comment on a poll" },
})

const recoverCommand = buildCommand({
  async func(this: CommandContext, flags: VisitorCliConfigFlags & { path: string; email: string; powJson?: string }) {
    const pow = visitorJsonFlag<VisitorSchedulingPowSolution>("visitorPollRecover", "powJson", flags.powJson)
    await visitorRunApi(this, flags, (config) =>
      visitorPollRecover({ config, path: flags.path, email: flags.email, pow }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      path: cliScalarFlagParams.requiredString("Poll path, <organizer>/<slug>"),
      email: cliScalarFlagParams.requiredString("Address the edit link is mailed to"),
      powJson: visitorPowJsonFlag,
    },
  },
  docs: { brief: "POST /api/poll/recover — mail the edit link for a poll response" },
})

const prefsCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & {
      token: string
      followVotes?: boolean
      wantsReminders?: boolean
      wantsFinal?: boolean
      mute?: boolean
      unsubscribeAll?: boolean
      lang?: string
    },
  ) {
    await visitorRunApi(this, flags, (config) =>
      visitorPollPrefs({
        config,
        token: flags.token,
        followVotes: flags.followVotes,
        wantsReminders: flags.wantsReminders,
        wantsFinal: flags.wantsFinal,
        mute: flags.mute,
        unsubscribeAll: flags.unsubscribeAll,
        lang: flags.lang,
      }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      token: cliScalarFlagParams.requiredString("Edit or mailed prefs link token"),
      followVotes: cliScalarFlagParams.optionalBoolean("Follow vote changes by email"),
      wantsReminders: cliScalarFlagParams.optionalBoolean("Receive reminders"),
      wantsFinal: cliScalarFlagParams.optionalBoolean("Receive the final notice"),
      mute: cliScalarFlagParams.optionalBoolean("Turn off votes, reminders and the final notice at once"),
      unsubscribeAll: cliScalarFlagParams.optionalBoolean("Unsubscribe from the poll (mailed prefs link only)"),
      lang: cliScalarFlagParams.optionalString("Language of the reply"),
    },
  },
  docs: { brief: "POST /api/poll/prefs — update a voter's reminder and notice preferences" },
})

const organizerCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & {
      path: string
      action: string
      option?: string
      start?: number
      duration?: number
      invitees?: string[]
      optionalInvitees?: string[]
      extraInvitees?: string[]
      presetRsvp?: boolean
      notifyOthers?: boolean
      message?: string
      calendarId?: string
      responseIds?: string[]
      responseId?: string
      emails?: string[]
      bearer: string
    },
  ) {
    await visitorRunApi(this, flags, (config) =>
      visitorPollOrganizer({
        config,
        path: flags.path,
        action: flags.action as VisitorPollOrganizerOptions["action"],
        option: flags.option,
        start: flags.start,
        duration: flags.duration,
        invitees: flags.invitees,
        optionalInvitees: flags.optionalInvitees,
        extraInvitees: flags.extraInvitees,
        presetRsvp: flags.presetRsvp,
        notifyOthers: flags.notifyOthers,
        message: flags.message,
        calendarId: flags.calendarId,
        responseIds: flags.responseIds,
        responseId: flags.responseId,
        emails: flags.emails,
        bearer: flags.bearer,
      }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      path: cliScalarFlagParams.requiredString("Poll path, <organizer>/<slug>"),
      action: cliScalarFlagParams.requiredString(
        "finalize, close, reopen, cancel, delete, remind, removeResponse or invite",
      ),
      option: cliScalarFlagParams.optionalString("finalize: option key of a times poll"),
      start: cliScalarFlagParams.optionalNumber("finalize: start, Unix seconds (instead of option)"),
      duration: cliScalarFlagParams.optionalNumber("finalize: duration in seconds (with start)"),
      invitees: cliScalarFlagParams.optionalStringList("finalize: comma-separated invitee emails"),
      optionalInvitees: cliScalarFlagParams.optionalStringList("finalize: comma-separated optional invitee emails"),
      extraInvitees: cliScalarFlagParams.optionalStringList("finalize: comma-separated extra invitee emails"),
      presetRsvp: cliScalarFlagParams.optionalBoolean("finalize: pre-set RSVP for invitees"),
      notifyOthers: cliScalarFlagParams.optionalBoolean("finalize: notify the other voters"),
      message: cliScalarFlagParams.optionalString("close, cancel, reopen, finalize: message to voters"),
      calendarId: cliScalarFlagParams.optionalString("finalize: calendar to store the event in"),
      responseIds: cliScalarFlagParams.optionalStringList("remind: comma-separated response ids"),
      responseId: cliScalarFlagParams.optionalString("removeResponse: response id to remove"),
      emails: cliScalarFlagParams.optionalStringList("invite: comma-separated email addresses"),
      bearer: cliScalarFlagParams.requiredString("Signed-in organizer's access token (sent as Bearer)"),
    },
  },
  docs: { brief: "POST /api/poll/organizer — finalize, close, remind, invite or delete as the organizer" },
})

export const visitorPollCommands = buildRouteMap({
  routes: {
    get: getCommand,
    vote: voteCommand,
    verify: verifyCommand,
    resend: resendCommand,
    comment: commentCommand,
    recover: recoverCommand,
    prefs: prefsCommand,
    organizer: organizerCommand,
  },
  docs: {
    brief: "Visitor polls: read, vote, verify, comment, recover the edit link and organize (anonymous, PoW-guarded)",
  },
})
