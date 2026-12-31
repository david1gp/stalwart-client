import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"
import type { Mdn } from "./Mdn.js"

export const mdnSendOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  accountId: a.optional(a.string()),
  identityId: a.pipe(a.string(), a.minLength(1)),
  send: a.record(a.string(), a.record(a.string(), a.unknown())),
  onSuccessUpdateEmail: a.optional(a.record(a.string(), a.record(a.string(), a.unknown()))),
})

export type MdnSendOptions = Omit<a.InferInput<typeof mdnSendOptionsSchema>, "send"> & {
  send: Record<string, Mdn>
}
