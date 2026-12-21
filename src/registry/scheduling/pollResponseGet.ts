import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryPollResponse } from "../generated/RegistryPollResponse.js"
import { registryGet } from "../registryGet.js"
import { type PollResponseGetOptions, pollResponseGetOptionsSchema } from "./pollResponseGetOptionsSchema.js"

/**
 * `x:PollResponse/get` — fetch by id (or all). One participant of a poll: an invitee, a voter, or both.
 * Requires `sysPollResponseGet`.
 */
export async function pollResponseGet(
  options: PollResponseGetOptions,
): PromiseResult<JmapGetResponse<RegistryPollResponse & { id: string }>> {
  const op = "pollResponseGet"
  const parsed = a.safeParse(pollResponseGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "PollResponse", ...args })
}
