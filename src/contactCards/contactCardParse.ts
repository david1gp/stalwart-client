import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { bodyOmitUndefined } from "../client/bodyOmitUndefined.js"
import { stalwartMethodCall } from "../client/stalwartMethodCall.js"
import type { ContactCard } from "./ContactCard.js"
import { contactCardAccountIdResolve } from "./contactCardAccountIdResolve.js"
import { type ContactCardParseOptions, contactCardParseOptionsSchema } from "./contactCardParseOptionsSchema.js"

export type ContactCardParseResult = {
  accountId: string | number
  parsed?: Record<string, ContactCard[]>
  notParsable?: readonly string[]
  notFound?: readonly string[]
}

export async function contactCardParse(options: ContactCardParseOptions): PromiseResult<ContactCardParseResult> {
  const op = "contactCardParse"
  const parsed = a.safeParse(contactCardParseOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const resolved = await contactCardAccountIdResolve({
    config: parsed.output.config,
    accountId: parsed.output.accountId,
  })
  if (!resolved.success) return resolved
  return stalwartMethodCall<ContactCardParseResult>({
    config: parsed.output.config,
    session: resolved.data.session,
    methodName: "ContactCard/parse",
    arguments: bodyOmitUndefined({
      accountId: resolved.data.accountId,
      blobIds: parsed.output.blobIds,
      properties: parsed.output.properties,
    }),
  })
}
