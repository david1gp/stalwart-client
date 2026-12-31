import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { ScimUser } from "./ScimUser.js"
import { scimRequest } from "./scimRequest.js"
import { type ScimUserReplaceOptions, scimUserReplaceOptionsSchema } from "./scimUserReplaceOptionsSchema.js"

export async function scimUserReplace(options: ScimUserReplaceOptions): PromiseResult<ScimUser> {
  const op = "scimUserReplace"
  const parsed = a.safeParse(scimUserReplaceOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, id, user, attributes, excludedAttributes } = parsed.output
  return scimRequest<ScimUser>({
    op,
    config,
    method: "PUT",
    path: `/scim/v2/Users/${encodeURIComponent(id)}`,
    query: {
      ...(attributes !== undefined ? { attributes: attributes.join(",") } : {}),
      ...(excludedAttributes !== undefined ? { excludedAttributes: excludedAttributes.join(",") } : {}),
    },
    body: user,
  })
}
