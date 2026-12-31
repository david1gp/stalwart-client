import * as a from "valibot"
import { createResult, createResultError, type PromiseResult } from "#result"
import { registrySet } from "../registrySet.js"
import { type BlockedIpRemoveOptions, blockedIpRemoveOptionsSchema } from "./blockedIpRemoveOptionsSchema.js"

export async function blockedIpRemove(options: BlockedIpRemoveOptions): PromiseResult<boolean> {
  const op = "blockedIpRemove"
  const parsed = a.safeParse(blockedIpRemoveOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const response = await registrySet({
    config: parsed.output.config,
    objectType: "BlockedIp",
    destroy: [parsed.output.id],
    ...(parsed.output.accountId !== undefined ? { accountId: parsed.output.accountId } : {}),
  })
  if (!response.success) return response
  return createResult(true)
}
