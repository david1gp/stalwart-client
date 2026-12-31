import { cliConfigFlagParams } from "../../cli/cliConfigFlagParams.js"
import { cliFail } from "../../cli/cliFail.js"
import { cliJsonParse } from "../../cli/cliJsonParse.js"
import { cliScalarFlagParams } from "../../cli/cliScalarFlagParams.js"

export const visitorBearerFlag = cliScalarFlagParams.optionalString(
  "Signed-in visitor access token, sent as Bearer (from visitor-signin token)",
)

export const visitorPowJsonFlag = cliScalarFlagParams.optionalString(
  'Solved proof-of-work as JSON, e.g. {"challenge":"…","nonce":123} (from visitor-pow challenge)',
)

export function visitorJsonFlag<T>(op: string, flag: string, value: string | undefined): T | undefined {
  const parsed = cliJsonParse(value, op, flag)
  if (!parsed.success) cliFail(parsed)
  return parsed.data as T | undefined
}

export const visitorConfigFlagParams = {
  baseUrl: cliConfigFlagParams.baseUrl,
}

export type VisitorCliConfigFlags = { baseUrl?: string }

export function visitorCliConfigFlags(flags: VisitorCliConfigFlags): VisitorCliConfigFlags {
  return flags.baseUrl === undefined ? {} : { baseUrl: flags.baseUrl }
}
