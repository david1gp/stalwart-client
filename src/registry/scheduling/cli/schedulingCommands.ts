import { buildCommand, buildRouteMap, type CommandContext } from "@stricli/core"
import { cliConfigFlagParams } from "../../../cli/cliConfigFlagParams.js"
import type { CliConfigFlags } from "../../../cli/cliConfigFlags.js"
import { cliFail } from "../../../cli/cliFail.js"
import { cliJsonParse } from "../../../cli/cliJsonParse.js"
import { cliRunApi } from "../../../cli/cliRunApi.js"
import { cliScalarFlagParams } from "../../../cli/cliScalarFlagParams.js"
import type { RegistryFilter } from "../../registryFilterSchema.js"
import { bookingGet } from "../bookingGet.js"
import { bookingPageGet } from "../bookingPageGet.js"
import { bookingPageQuery } from "../bookingPageQuery.js"
import { bookingPageSet } from "../bookingPageSet.js"
import { bookingProfileGet } from "../bookingProfileGet.js"
import { bookingProfileSet } from "../bookingProfileSet.js"
import { bookingQuery } from "../bookingQuery.js"
import { bookingSet } from "../bookingSet.js"
import { bookingSlotGet } from "../bookingSlotGet.js"
import { bookingSlotQuery } from "../bookingSlotQuery.js"
import { pollGet } from "../pollGet.js"
import { pollQuery } from "../pollQuery.js"
import { pollResponseGet } from "../pollResponseGet.js"
import { pollResponseQuery } from "../pollResponseQuery.js"
import { pollResponseSet } from "../pollResponseSet.js"
import { pollSet } from "../pollSet.js"
import { publicOptOutGet } from "../publicOptOutGet.js"
import { publicOptOutQuery } from "../publicOptOutQuery.js"
import { publicOptOutSet } from "../publicOptOutSet.js"
import { videoProviderGet } from "../videoProviderGet.js"
import { videoProviderQuery } from "../videoProviderQuery.js"
import { videoProviderSet } from "../videoProviderSet.js"

type AnyOp = (options: any) => Promise<any>

type GetFlags = CliConfigFlags & { ids?: string[]; properties?: string[] }

type SingletonGetFlags = CliConfigFlags & { properties?: string[] }

type QueryFlags = CliConfigFlags & {
  filterJson?: string
  sortJson?: string
  limit?: number
  position?: number
  anchor?: string
}

type SetFlags = CliConfigFlags & {
  createJson?: string
  updateJson?: string
  destroy?: string[]
}

type SingletonSetFlags = CliConfigFlags & { updateJson: string }

function getFlags() {
  return {
    ...cliConfigFlagParams,
    ids: cliScalarFlagParams.optionalStringList("Comma-separated ids to fetch (default: all)"),
    properties: cliScalarFlagParams.optionalStringList("Comma-separated properties to return"),
  }
}

function queryFlags() {
  return {
    ...cliConfigFlagParams,
    filterJson: cliScalarFlagParams.optionalString('Filter as JSON, e.g. {"pageId":"…"}'),
    sortJson: cliScalarFlagParams.optionalString('Sort as JSON array, e.g. [{"property":"id"}]'),
    limit: cliScalarFlagParams.optionalNumber("Max ids to return"),
    position: cliScalarFlagParams.optionalNumber("Zero-based start position"),
    anchor: cliScalarFlagParams.optionalString("Anchor id for pagination"),
  }
}

function setFlags() {
  return {
    ...cliConfigFlagParams,
    createJson: cliScalarFlagParams.optionalString('Creations as JSON: {"<creationId>": {…object…}}'),
    updateJson: cliScalarFlagParams.optionalString('Updates as JSON: {"<id>": {…patch…}}'),
    destroy: cliScalarFlagParams.optionalStringList("Comma-separated ids to destroy"),
  }
}

function jsonFlag<T>(op: string, flag: string, value: string | undefined): T | undefined {
  if (value === undefined) return undefined
  const parsed = cliJsonParse(value, op, flag)
  if (!parsed.success) cliFail(parsed)
  return parsed.data as T
}

function getRoute(brief: string, run: AnyOp) {
  return buildCommand({
    async func(this: CommandContext, flags: GetFlags) {
      await cliRunApi(this, flags, (config) => run({ config, ids: flags.ids, properties: flags.properties }))
    },
    parameters: { flags: getFlags() },
    docs: { brief },
  })
}

function queryRoute(brief: string, run: AnyOp) {
  return buildCommand({
    async func(this: CommandContext, flags: QueryFlags) {
      const op = "schedulingQuery"
      const filter = jsonFlag<RegistryFilter>(op, "filterJson", flags.filterJson)
      const sort = jsonFlag<{ property: string; isAscending?: boolean }[]>(op, "sortJson", flags.sortJson)
      await cliRunApi(this, flags, (config) =>
        run({ config, filter, sort, limit: flags.limit, position: flags.position, anchor: flags.anchor }),
      )
    },
    parameters: { flags: queryFlags() },
    docs: { brief },
  })
}

function setRoute(brief: string, run: AnyOp) {
  return buildCommand({
    async func(this: CommandContext, flags: SetFlags) {
      const op = "schedulingSet"
      const create = jsonFlag<Record<string, Record<string, unknown>>>(op, "createJson", flags.createJson)
      const update = jsonFlag<Record<string, Record<string, unknown>>>(op, "updateJson", flags.updateJson)
      await cliRunApi(this, flags, (config) => run({ config, create, update, destroy: flags.destroy }))
    },
    parameters: { flags: setFlags() },
    docs: { brief },
  })
}

function singletonGetRoute(brief: string, run: AnyOp) {
  return buildCommand({
    async func(this: CommandContext, flags: SingletonGetFlags) {
      await cliRunApi(this, flags, (config) => run({ config, properties: flags.properties }))
    },
    parameters: {
      flags: {
        ...cliConfigFlagParams,
        properties: cliScalarFlagParams.optionalStringList("Comma-separated properties to return"),
      },
    },
    docs: { brief },
  })
}

function singletonSetRoute(brief: string, run: AnyOp) {
  return buildCommand({
    async func(this: CommandContext, flags: SingletonSetFlags) {
      const op = "schedulingSet"
      const patch = jsonFlag<Record<string, unknown>>(op, "updateJson", flags.updateJson)
      await cliRunApi(this, flags, (config) => run({ config, patch }))
    },
    parameters: {
      flags: {
        ...cliConfigFlagParams,
        updateJson: cliScalarFlagParams.requiredString('Patch as JSON: {"<property>": value, …}'),
      },
    },
    docs: { brief },
  })
}

export const schedulingCommands = buildRouteMap({
  routes: {
    booking: buildRouteMap({
      routes: {
        get: getRoute("x:Booking/get — fetch by id (or all)", bookingGet),
        query: queryRoute("x:Booking/query — list ids", bookingQuery),
        set: setRoute("x:Booking/set — create, update or destroy", bookingSet),
      },
      docs: { brief: "A booking made on a booking page: an appointment or a group seat" },
    }),
    "booking-page": buildRouteMap({
      routes: {
        get: getRoute("x:BookingPage/get — fetch by id (or all)", bookingPageGet),
        query: queryRoute("x:BookingPage/query — list ids", bookingPageQuery),
        set: setRoute("x:BookingPage/set — create, update or destroy", bookingPageSet),
      },
      docs: { brief: "A bookable meeting type: what visitors can book, when, where, with whom and under which rules" },
    }),
    "booking-profile": buildRouteMap({
      routes: {
        get: singletonGetRoute("x:BookingProfile/get — read the BookingProfile singleton", bookingProfileGet),
        set: singletonSetRoute("x:BookingProfile/set — patch the singleton", bookingProfileSet),
      },
      docs: {
        brief:
          "Public booking profile of a user or group account: the landing page that lists its booking pages, plus the availability schedules its pages use",
      },
    }),
    "booking-slot": buildRouteMap({
      routes: {
        get: getRoute("x:BookingSlot/get — fetch by id (or all)", bookingSlotGet),
        query: queryRoute("x:BookingSlot/query — list ids", bookingSlotQuery),
      },
      docs: { brief: "A time a booking page offers for one meeting length, computed on every query and never stored" },
    }),
    poll: buildRouteMap({
      routes: {
        get: getRoute("x:Poll/get — fetch by id (or all)", pollGet),
        query: queryRoute("x:Poll/query — list ids", pollQuery),
        set: setRoute("x:Poll/set — create, update or destroy", pollSet),
      },
      docs: {
        brief:
          "A group poll: proposed times or an availability grid, voted on through a public link or by invited participants",
      },
    }),
    "poll-response": buildRouteMap({
      routes: {
        get: getRoute("x:PollResponse/get — fetch by id (or all)", pollResponseGet),
        query: queryRoute("x:PollResponse/query — list ids", pollResponseQuery),
        set: setRoute("x:PollResponse/set — create, update or destroy", pollResponseSet),
      },
      docs: { brief: "One participant of a poll: an invitee, a voter, or both" },
    }),
    "public-opt-out": buildRouteMap({
      routes: {
        get: getRoute("x:PublicOptOut/get — fetch by id (or all)", publicOptOutGet),
        query: queryRoute("x:PublicOptOut/query — list ids", publicOptOutQuery),
        set: setRoute("x:PublicOptOut/set — create, update or destroy", publicOptOutSet),
      },
      docs: {
        brief:
          "An email address that stopped poll or booking email from this server, outside invitations and changes to meetings it is part of",
      },
    }),
    "video-provider": buildRouteMap({
      routes: {
        get: getRoute("x:VideoProvider/get — fetch by id (or all)", videoProviderGet),
        query: queryRoute("x:VideoProvider/query — list ids", videoProviderQuery),
        set: setRoute("x:VideoProvider/set — create, update or destroy", videoProviderSet),
      },
      docs: {
        brief: "Defines a video conferencing service that creates meeting rooms for bookings and finalized polls",
      },
    }),
  },
  docs: {
    brief: "Public booking pages, meeting polls, video providers and public opt-outs (Stalwart v1.3.0+)",
  },
})
