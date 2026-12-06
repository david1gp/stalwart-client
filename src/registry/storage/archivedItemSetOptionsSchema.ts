import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

const setPatchSchema = a.record(a.string(), a.unknown())

/**
 * `x:ArchivedItem/set` options. Create always fails with
 * "Archived items cannot be created". Set `status: "requestRestore"` to
 * request a restore, or update `archivedUntil` to change retention without
 * requesting a restore.
 */
export const archivedItemSetOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  update: a.optional(a.record(a.string(), setPatchSchema)),
  destroy: a.optional(a.array(a.string())),
  ifInState: a.optional(a.string()),
  accountId: a.optional(a.string()),
})

export type ArchivedItemSetOptions = a.InferInput<typeof archivedItemSetOptionsSchema>
