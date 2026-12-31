import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

export const blockedIpAddOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  address: a.pipe(a.string(), a.minLength(1)),
  expiresAt: a.optional(a.string()),
  reason: a.optional(a.picklist(["authFailure", "loitering", "manual", "other", "portScanning", "rcptToFailure"])),
  accountId: a.optional(a.string()),
})

export type BlockedIpAddOptions = a.InferInput<typeof blockedIpAddOptionsSchema>
