import { buildCommand, buildRouteMap, type CommandContext } from "@stricli/core"
import { cliScalarFlagParams } from "../../../cli/cliScalarFlagParams.js"
import { visitorRunApi } from "../../cli/visitorRunApi.js"
import { type VisitorCliConfigFlags, visitorConfigFlagParams } from "../../cli/visitorSchedulingFlags.js"
import { visitorSigninDiscover } from "../visitorSigninDiscover.js"
import { visitorSigninToken } from "../visitorSigninToken.js"

const discoverCommand = buildCommand({
  async func(this: CommandContext, flags: VisitorCliConfigFlags & { email: string }) {
    await visitorRunApi(this, flags, (config) => visitorSigninDiscover({ config, email: flags.email }))
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      email: cliScalarFlagParams.requiredString("Email whose domain decides the sign-in provider"),
    },
  },
  docs: { brief: "POST /api/signin/discover — how an email's domain signs in (local or external OIDC)" },
})

const tokenCommand = buildCommand({
  async func(
    this: CommandContext,
    flags: VisitorCliConfigFlags & { email: string; code: string; verifier: string; iss?: string },
  ) {
    await visitorRunApi(this, flags, (config) =>
      visitorSigninToken({ config, email: flags.email, code: flags.code, verifier: flags.verifier, iss: flags.iss }),
    )
  },
  parameters: {
    flags: {
      ...visitorConfigFlagParams,
      email: cliScalarFlagParams.requiredString("Email the sign-in started with"),
      code: cliScalarFlagParams.requiredString("Authorization code from the provider redirect"),
      verifier: cliScalarFlagParams.requiredString("PKCE code verifier matching the sent challenge (43-128 chars)"),
      iss: cliScalarFlagParams.optionalString("Issuer from the redirect, checked against the provider"),
    },
  },
  docs: { brief: "POST /api/signin/token — exchange an authorization code for a visitor access token" },
})

export const visitorSigninCommands = buildRouteMap({
  routes: {
    discover: discoverCommand,
    token: tokenCommand,
  },
  docs: { brief: "Visitor sign-in discovery and token exchange (anonymous)" },
})
