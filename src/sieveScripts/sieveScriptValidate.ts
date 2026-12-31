import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { stalwartMethodCall } from "../client/stalwartMethodCall.js"
import { sieveScriptAccountIdResolve } from "./sieveScriptAccountIdResolve.js"
import {
  type SieveScriptValidateOptions,
  sieveScriptValidateOptionsSchema,
} from "./sieveScriptValidateOptionsSchema.js"

export type SieveScriptValidateResult = {
  accountId: string | number
  error?: { type: string; description?: string } | null
}

export async function sieveScriptValidate(
  options: SieveScriptValidateOptions,
): PromiseResult<SieveScriptValidateResult> {
  const op = "sieveScriptValidate"
  const parsed = a.safeParse(sieveScriptValidateOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const resolved = await sieveScriptAccountIdResolve({
    config: parsed.output.config,
    accountId: parsed.output.accountId,
  })
  if (!resolved.success) return resolved
  return stalwartMethodCall<SieveScriptValidateResult>({
    config: parsed.output.config,
    session: resolved.data.session,
    methodName: "SieveScript/validate",
    arguments: {
      accountId: resolved.data.accountId,
      blobId: parsed.output.blobId,
    },
  })
}
