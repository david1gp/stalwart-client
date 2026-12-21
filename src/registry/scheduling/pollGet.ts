import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryPoll } from "../generated/RegistryPoll.js"
import { registryGet } from "../registryGet.js"
import { type PollGetOptions, pollGetOptionsSchema } from "./pollGetOptionsSchema.js"

/**
 * `x:Poll/get` — fetch by id (or all). A group poll: proposed times or an availability grid, voted on through a public link or by invited participants.
 * Requires `sysPollGet`.
 */
export async function pollGet(options: PollGetOptions): PromiseResult<JmapGetResponse<RegistryPoll & { id: string }>> {
  const op = "pollGet"
  const parsed = a.safeParse(pollGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "Poll", ...args })
}
