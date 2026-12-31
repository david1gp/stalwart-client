import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { scimRequest } from "./scimRequest.js"
import { type ScimUserDeleteOptions, scimUserDeleteOptionsSchema } from "./scimUserDeleteOptionsSchema.js"

export async function scimUserDelete(options: ScimUserDeleteOptions): PromiseResult<undefined> {
  const op = "scimUserDelete"
  const parsed = a.safeParse(scimUserDeleteOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return scimRequest<undefined>({
    op,
    config: parsed.output.config,
    method: "DELETE",
    path: `/scim/v2/Users/${encodeURIComponent(parsed.output.id)}`,
  })
}
