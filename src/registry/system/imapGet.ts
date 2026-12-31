import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryImap } from "../generated/RegistryImap.js"
import { registryGet } from "../registryGet.js"
import { type ImapGetOptions, imapGetOptionsSchema } from "./imapGetOptionsSchema.js"

export async function imapGet(options: ImapGetOptions): PromiseResult<JmapGetResponse<RegistryImap & { id: string }>> {
  const op = "imapGet"
  const parsed = a.safeParse(imapGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "Imap" })
}
