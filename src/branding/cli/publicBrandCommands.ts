import { buildCommand, buildRouteMap, type CommandContext } from "@stricli/core"
import { cliConfigFlagParams } from "../../cli/cliConfigFlagParams.js"
import type { CliConfigFlags } from "../../cli/cliConfigFlags.js"
import { cliRunApi } from "../../cli/cliRunApi.js"
import { cliScalarFlagParams } from "../../cli/cliScalarFlagParams.js"
import { publicBrandGet } from "../publicBrandGet.js"

const getCommand = buildCommand({
  async func(this: CommandContext, flags: CliConfigFlags & { domain?: string; lang?: string; rsvp?: string }) {
    await cliRunApi(this, flags, (config) =>
      publicBrandGet({ config, domain: flags.domain, lang: flags.lang, rsvp: flags.rsvp }),
    )
  },
  parameters: {
    flags: {
      ...cliConfigFlagParams,
      domain: cliScalarFlagParams.optionalString("Host whose brand to return (default: the server host)"),
      lang: cliScalarFlagParams.optionalString("Language for the texts, e.g. de (default: en)"),
      rsvp: cliScalarFlagParams.optionalString("RSVP token from an invitation link"),
    },
  },
  docs: { brief: "GET /branding — public brand for a host or RSVP token (anonymous)" },
})

export const publicBrandCommands = buildRouteMap({
  routes: {
    get: getCommand,
  },
  docs: { brief: "Public branding of the login, RSVP and other public pages (anonymous)" },
})
