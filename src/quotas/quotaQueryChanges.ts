import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { bodyOmitUndefined } from "../client/bodyOmitUndefined.js"
import { stalwartMethodCall } from "../client/stalwartMethodCall.js"
import type { JmapQueryChangesResponse } from "../jmap/jmapQueryChangesResponse.js"
import { quotaAccountIdResolve } from "./quotaAccountIdResolve.js"
import { type QuotaQueryChangesOptions, quotaQueryChangesOptionsSchema } from "./quotaQueryChangesOptionsSchema.js"

export async function quotaQueryChanges(options: QuotaQueryChangesOptions): PromiseResult<JmapQueryChangesResponse> {
  const op = "quotaQueryChanges"
  const parsed = a.safeParse(quotaQueryChangesOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const resolved = await quotaAccountIdResolve({
    config: parsed.output.config,
    accountId: parsed.output.accountId,
  })
  if (!resolved.success) return resolved
  return stalwartMethodCall<JmapQueryChangesResponse>({
    config: parsed.output.config,
    session: resolved.data.session,
    methodName: "Quota/queryChanges",
    arguments: bodyOmitUndefined({
      accountId: resolved.data.accountId,
      sinceQueryState: parsed.output.sinceQueryState,
      filter: parsed.output.filter,
      sort: parsed.output.sort,
      maxChanges: parsed.output.maxChanges,
      calculateTotal: parsed.output.calculateTotal,
    }),
  })
}
