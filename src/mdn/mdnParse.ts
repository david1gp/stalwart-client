import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { stalwartMethodCall } from "../client/stalwartMethodCall.js"
import { jmapCapabilities } from "../jmap/jmapCapabilities.js"
import { mailAccountIdResolve } from "../mailboxes/mailAccountIdResolve.js"
import type { MdnParseResponse } from "./MdnParseResponse.js"
import { type MdnParseOptions, mdnParseOptionsSchema } from "./mdnParseOptionsSchema.js"

export async function mdnParse(options: MdnParseOptions): PromiseResult<MdnParseResponse> {
  const op = "mdnParse"
  const parsed = a.safeParse(mdnParseOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, accountId, ...args } = parsed.output
  const preferred = await mailAccountIdResolve({ accountId, config, capability: jmapCapabilities.mdn })
  const resolved = preferred.success
    ? preferred
    : preferred.errorMessage.startsWith("No accountId")
      ? await mailAccountIdResolve({ accountId, config, capability: jmapCapabilities.mail })
      : preferred
  if (!resolved.success) return resolved
  return stalwartMethodCall<MdnParseResponse>({
    config,
    methodName: "MDN/parse",
    arguments: { accountId: resolved.data.accountId, ...args },
    ...(resolved.data.session === undefined ? {} : { session: resolved.data.session }),
  })
}
