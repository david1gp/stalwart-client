import { cliConfigFlagParams } from "../../cli/cliConfigFlagParams.js"
import { cliFail } from "../../cli/cliFail.js"
import { cliJsonParse } from "../../cli/cliJsonParse.js"
import { cliScalarFlagParams } from "../../cli/cliScalarFlagParams.js"

/** `--bearer`: a signed-in visitor's access token, sent as `Authorization: Bearer …`. Never the admin token. */
export const visitorBearerFlag = cliScalarFlagParams.optionalString(
  "Signed-in visitor access token, sent as Bearer (from visitor-signin token)",
)

/** `--powJson`: a solved proof-of-work, `{"challenge":"…","nonce":123}`, from visitor-pow challenge. */
export const visitorPowJsonFlag = cliScalarFlagParams.optionalString(
  'Solved proof-of-work as JSON, e.g. {"challenge":"…","nonce":123} (from visitor-pow challenge)',
)

/** Parse a JSON flag value. Invalid JSON ends the command with the Result error; `undefined` stays `undefined`. */
export function visitorJsonFlag<T>(op: string, flag: string, value: string | undefined): T | undefined {
  const parsed = cliJsonParse(value, op, flag)
  if (!parsed.success) cliFail(parsed)
  return parsed.data as T | undefined
}

/**
 * Config flags for visitor calls. Only `--baseUrl`: the visitor routes are anonymous, so the admin credential flags
 * (`--token`, `--username`, `--password`) are not offered here. Their names would also clash with the visitor's own
 * link `token` option.
 */
export const visitorConfigFlagParams = {
  baseUrl: cliConfigFlagParams.baseUrl,
}

/** Config flags of a visitor command. */
export type VisitorCliConfigFlags = { baseUrl?: string }

/**
 * Reduces a visitor command's parsed flags to the config flags that reach `cliConfigLoad`. Command options such as
 * `--token` (edit or verify link tokens), `--bearer` or `--link` are request fields, not credentials, so they are
 * dropped here instead of being read as `STALWART_TOKEN`, `STALWART_USERNAME` or `STALWART_PASSWORD`.
 */
export function visitorCliConfigFlags(flags: VisitorCliConfigFlags): VisitorCliConfigFlags {
  return flags.baseUrl === undefined ? {} : { baseUrl: flags.baseUrl }
}
