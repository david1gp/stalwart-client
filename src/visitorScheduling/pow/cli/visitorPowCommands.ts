import { buildCommand, buildRouteMap, type CommandContext } from "@stricli/core"
import { cliScalarFlagParams } from "../../../cli/cliScalarFlagParams.js"
import { visitorRunApi } from "../../cli/visitorRunApi.js"
import { type VisitorCliConfigFlags, visitorConfigFlagParams } from "../../cli/visitorSchedulingFlags.js"
import type { VisitorPowAction } from "../VisitorPowAction.js"
import { visitorPowChallenge } from "../visitorPowChallenge.js"

const challengeCommand = buildCommand({
  async func(this: CommandContext, flags: VisitorCliConfigFlags & { path: string; action: string; link?: string }) {
    await visitorRunApi(this, flags, (config) =>
      visitorPowChallenge({
        config,
        path: flags.path,
        action: flags.action as VisitorPowAction,
        link: flags.link,
      }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      path: cliScalarFlagParams.requiredString(
        "Booking page path (hold, book, resend) or poll path (vote, comment, recover)",
      ),
      action: cliScalarFlagParams.requiredString("hold, book, resend, vote, comment or recover"),
      link: cliScalarFlagParams.optionalString("Private invitation link, when the booking page is not public"),
    },
  },
  docs: { brief: "POST /api/pow — issue a proof-of-work challenge for a protected visitor action" },
})

export const visitorPowCommands = buildRouteMap({
  routes: {
    challenge: challengeCommand,
  },
  docs: { brief: "Visitor proof-of-work challenges (anonymous)" },
})
