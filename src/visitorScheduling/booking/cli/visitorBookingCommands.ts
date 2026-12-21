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
import { visitorBookingBook } from "../visitorBookingBook.js"
import type { VisitorBookingBookOptions } from "../visitorBookingBookOptionsSchema.js"
import { visitorBookingBusy } from "../visitorBookingBusy.js"
import { visitorBookingCancel } from "../visitorBookingCancel.js"
import type { VisitorBookingCancelOptions } from "../visitorBookingCancelOptionsSchema.js"
import { visitorBookingErase } from "../visitorBookingErase.js"
import { visitorBookingExport } from "../visitorBookingExport.js"
import { visitorBookingHold } from "../visitorBookingHold.js"
import { visitorBookingManage } from "../visitorBookingManage.js"
import { visitorBookingPage } from "../visitorBookingPage.js"
import { visitorBookingPrefs } from "../visitorBookingPrefs.js"
import { visitorBookingReschedule } from "../visitorBookingReschedule.js"
import { visitorBookingResend } from "../visitorBookingResend.js"
import { visitorBookingSlots } from "../visitorBookingSlots.js"
import { visitorBookingVerify } from "../visitorBookingVerify.js"

const pageCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & { path: string; link?: string; lang?: string; bearer?: string },
  ) {
    await visitorRunApi(this, flags, (config) =>
      visitorBookingPage({ config, path: flags.path, link: flags.link, lang: flags.lang, bearer: flags.bearer }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      path: cliScalarFlagParams.requiredString("Booking profile or page path, e.g. alice or alice/intro"),
      link: cliScalarFlagParams.optionalString("Private invitation link token"),
      lang: cliScalarFlagParams.optionalString("Language for the page, e.g. de-DE"),
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/booking/page — read a booking profile or bookable page" },
})

const slotsCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & {
      path?: string
      link?: string
      manage?: string
      from: number
      to: number
      duration: number
      resource?: number
      bearer?: string
    },
  ) {
    await visitorRunApi(this, flags, (config) =>
      visitorBookingSlots({
        config,
        path: flags.path,
        link: flags.link,
        manage: flags.manage,
        from: flags.from,
        to: flags.to,
        duration: flags.duration,
        resource: flags.resource,
        bearer: flags.bearer,
      }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      path: cliScalarFlagParams.optionalString("Page path, e.g. alice/intro (or use --link or --manage)"),
      link: cliScalarFlagParams.optionalString("Private invitation link token"),
      manage: cliScalarFlagParams.optionalString("Manage token of a booking to reschedule"),
      from: cliScalarFlagParams.requiredNumber("Window start, Unix seconds"),
      to: cliScalarFlagParams.requiredNumber("Window end, Unix seconds"),
      duration: cliScalarFlagParams.requiredNumber("Booking length in seconds"),
      resource: cliScalarFlagParams.optionalNumber("Resource index from the page's resources"),
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/booking/slots — bookable start times between two Unix timestamps" },
})

const holdCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & {
      path?: string
      link?: string
      manage?: string
      start: number
      duration: number
      resource?: number
      powJson?: string
      previous?: string
      replaces?: string
      bearer?: string
    },
  ) {
    const op = "visitorBookingHold"
    const pow = visitorJsonFlag<VisitorSchedulingPowSolution>(op, "powJson", flags.powJson)
    await visitorRunApi(this, flags, (config) =>
      visitorBookingHold({
        config,
        path: flags.path,
        link: flags.link,
        manage: flags.manage,
        start: flags.start,
        duration: flags.duration,
        resource: flags.resource,
        pow,
        previous: flags.previous,
        replaces: flags.replaces,
        bearer: flags.bearer,
      }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      path: cliScalarFlagParams.optionalString("Page path, e.g. alice/intro (or use --link)"),
      link: cliScalarFlagParams.optionalString("Private invitation link token"),
      manage: cliScalarFlagParams.optionalString("Manage token of a booking being rescheduled"),
      start: cliScalarFlagParams.requiredNumber("Slot start, Unix seconds"),
      duration: cliScalarFlagParams.requiredNumber("Booking length in seconds"),
      resource: cliScalarFlagParams.optionalNumber("Resource index from the page's resources"),
      powJson: visitorPowJsonFlag,
      previous: cliScalarFlagParams.optionalString("Hold token of an earlier hold to release"),
      replaces: cliScalarFlagParams.optionalString("Booking token being replaced"),
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/booking/hold — reserve a slot and receive the hold token" },
})

const bookCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & {
      hold: string
      name?: string
      email?: string
      phone?: string
      guests?: string[]
      answersJson?: string
      note?: string
      locationJson?: string
      timeZone?: string
      locale?: string
      consent?: boolean
      emailReminders?: boolean
      powJson?: string
      replaces?: string
      bearer?: string
    },
  ) {
    const op = "visitorBookingBook"
    const answers = visitorJsonFlag<VisitorBookingBookOptions["answers"]>(op, "answersJson", flags.answersJson)
    const location = visitorJsonFlag<VisitorBookingBookOptions["location"]>(op, "locationJson", flags.locationJson)
    const pow = visitorJsonFlag<VisitorSchedulingPowSolution>(op, "powJson", flags.powJson)
    await visitorRunApi(this, flags, (config) =>
      visitorBookingBook({
        config,
        hold: flags.hold,
        name: flags.name,
        email: flags.email,
        phone: flags.phone,
        guests: flags.guests,
        answers,
        note: flags.note,
        location,
        timeZone: flags.timeZone,
        locale: flags.locale,
        consent: flags.consent,
        emailReminders: flags.emailReminders,
        pow,
        replaces: flags.replaces,
        bearer: flags.bearer,
      }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      hold: cliScalarFlagParams.requiredString("Hold token from visitor-booking hold"),
      name: cliScalarFlagParams.optionalString("Booker name"),
      email: cliScalarFlagParams.optionalString("Booker email"),
      phone: cliScalarFlagParams.optionalString("Booker phone"),
      guests: cliScalarFlagParams.optionalStringList("Comma-separated guest email addresses"),
      answersJson: cliScalarFlagParams.optionalString('Form answers as JSON, e.g. [{"key":"topic","values":["demo"]}]'),
      note: cliScalarFlagParams.optionalString("Optional note to the host"),
      locationJson: cliScalarFlagParams.optionalString('Location choice as JSON, e.g. {"key":"video","value":"…"}'),
      timeZone: cliScalarFlagParams.optionalString("IANA time zone of the booker, e.g. Europe/Berlin"),
      locale: cliScalarFlagParams.optionalString("Locale of the confirmation, e.g. de-DE"),
      consent: cliScalarFlagParams.optionalBoolean("Consent to the page's consent text"),
      emailReminders: cliScalarFlagParams.optionalBoolean("Send reminder emails"),
      powJson: visitorPowJsonFlag,
      replaces: cliScalarFlagParams.optionalString("Booking token being replaced"),
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/booking/book — confirm a held slot with the booker's details" },
})

const verifyCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & { token: string; code?: string; lang?: string; peek?: boolean; bearer?: string },
  ) {
    await visitorRunApi(this, flags, (config) =>
      visitorBookingVerify({
        config,
        token: flags.token,
        code: flags.code,
        lang: flags.lang,
        peek: flags.peek,
        bearer: flags.bearer,
      }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      token: cliScalarFlagParams.requiredString("Verify token from the book reply"),
      code: cliScalarFlagParams.optionalString("Emailed code (omit for a link)"),
      lang: cliScalarFlagParams.optionalString("Language of the reply"),
      peek: cliScalarFlagParams.optionalBoolean("Check the token without confirming"),
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/booking/verify — confirm the booker's email with a code or link" },
})

const resendCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & { token: string; powJson?: string; check?: boolean; bearer?: string },
  ) {
    const pow = visitorJsonFlag<VisitorSchedulingPowSolution>("visitorBookingResend", "powJson", flags.powJson)
    await visitorRunApi(this, flags, (config) =>
      visitorBookingResend({ config, token: flags.token, pow, check: flags.check, bearer: flags.bearer }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      token: cliScalarFlagParams.requiredString("Verify token from the book reply (not the manage token)"),
      powJson: visitorPowJsonFlag,
      check: cliScalarFlagParams.optionalBoolean("Include the current booking status in the reply"),
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/booking/resend — send the verification code or link again" },
})

const manageCommand = buildCommand({
  async func(this: CommandContext, flags: VisitorCliConfigFlags & { token: string; lang?: string; bearer?: string }) {
    await visitorRunApi(this, flags, (config) =>
      visitorBookingManage({ config, token: flags.token, lang: flags.lang, bearer: flags.bearer }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      token: cliScalarFlagParams.requiredString("Manage token from the manage link"),
      lang: cliScalarFlagParams.optionalString("Language of the reply"),
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/booking/manage — read a booking with its manage token" },
})

const rescheduleCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & { token: string; hold: string; reason?: string; powJson?: string; bearer?: string },
  ) {
    const pow = visitorJsonFlag<VisitorSchedulingPowSolution>("visitorBookingReschedule", "powJson", flags.powJson)
    await visitorRunApi(this, flags, (config) =>
      visitorBookingReschedule({
        config,
        token: flags.token,
        hold: flags.hold,
        reason: flags.reason,
        pow,
        bearer: flags.bearer,
      }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      token: cliScalarFlagParams.requiredString("Manage token of the booking"),
      hold: cliScalarFlagParams.requiredString("Hold token for the new time from visitor-booking hold"),
      reason: cliScalarFlagParams.optionalString("Reason for the change"),
      powJson: visitorPowJsonFlag,
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/booking/reschedule — move a booking to a held slot" },
})

const cancelCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & { token: string; reason?: string; message?: string; bearer?: string },
  ) {
    await visitorRunApi(this, flags, (config) =>
      visitorBookingCancel({
        config,
        token: flags.token,
        reason: flags.reason as VisitorBookingCancelOptions["reason"],
        message: flags.message,
        bearer: flags.bearer,
      }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      token: cliScalarFlagParams.requiredString("Manage token of the booking"),
      reason: cliScalarFlagParams.optionalString("notNeeded, other, scheduleConflict or wentElsewhere"),
      message: cliScalarFlagParams.optionalString("Optional note to the host"),
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/booking/cancel — cancel a booking with its manage token" },
})

const prefsCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & { token: string; emailReminders?: boolean; optOut?: boolean; bearer?: string },
  ) {
    await visitorRunApi(this, flags, (config) =>
      visitorBookingPrefs({
        config,
        token: flags.token,
        emailReminders: flags.emailReminders,
        optOut: flags.optOut,
        bearer: flags.bearer,
      }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      token: cliScalarFlagParams.requiredString("Manage token of the booking"),
      emailReminders: cliScalarFlagParams.optionalBoolean("Opt in or out of reminder emails"),
      optOut: cliScalarFlagParams.optionalBoolean("Opt out of the booking's messages"),
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/booking/prefs — update reminder and opt-out preferences" },
})

const exportCommand = buildCommand({
  async func(this: CommandContext, flags: VisitorCliConfigFlags & { token: string; bearer?: string }) {
    await visitorRunApi(this, flags, (config) =>
      visitorBookingExport({ config, token: flags.token, bearer: flags.bearer }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      token: cliScalarFlagParams.requiredString("Manage token of the booking"),
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/booking/export — the visitor's own copy of the booking data" },
})

const eraseCommand = buildCommand({
  async func(this: CommandContext, flags: VisitorCliConfigFlags & { token: string; lang?: string; bearer?: string }) {
    await visitorRunApi(this, flags, (config) =>
      visitorBookingErase({ config, token: flags.token, lang: flags.lang, bearer: flags.bearer }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      token: cliScalarFlagParams.requiredString("Manage token of the booking"),
      lang: cliScalarFlagParams.optionalString("Language of the reply"),
      bearer: visitorBearerFlag,
    },
  },
  docs: { brief: "POST /api/booking/erase — delete the booker's personal data of a booking" },
})

const busyCommand = buildCommand({
  async func(this: CommandContext, flags: VisitorCliConfigFlags & { from: number; to: number; bearer: string }) {
    await visitorRunApi(this, flags, (config) =>
      visitorBookingBusy({ config, from: flags.from, to: flags.to, bearer: flags.bearer }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      from: cliScalarFlagParams.requiredNumber("Window start, Unix seconds"),
      to: cliScalarFlagParams.requiredNumber("Window end, Unix seconds"),
      bearer: cliScalarFlagParams.requiredString("Signed-in host's access token (sent as Bearer)"),
    },
  },
  docs: { brief: "POST /api/booking/busy — busy intervals of the signed-in host's calendar" },
})

export const visitorBookingCommands = buildRouteMap({
  routes: {
    page: pageCommand,
    slots: slotsCommand,
    hold: holdCommand,
    book: bookCommand,
    verify: verifyCommand,
    resend: resendCommand,
    manage: manageCommand,
    reschedule: rescheduleCommand,
    cancel: cancelCommand,
    prefs: prefsCommand,
    export: exportCommand,
    erase: eraseCommand,
    busy: busyCommand,
  },
  docs: { brief: "Visitor booking pages: browse, hold, book, verify, manage and erase (anonymous, PoW-guarded)" },
})
