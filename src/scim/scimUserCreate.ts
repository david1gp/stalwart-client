import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { ScimUser } from "./ScimUser.js"
import { scimRequest } from "./scimRequest.js"
import { type ScimUserCreateOptions, scimUserCreateOptionsSchema } from "./scimUserCreateOptionsSchema.js"

export async function scimUserCreate(options: ScimUserCreateOptions): PromiseResult<ScimUser> {
  const op = "scimUserCreate"
  const parsed = a.safeParse(scimUserCreateOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, user, attributes, excludedAttributes } = parsed.output
  return scimRequest<ScimUser>({
    op,
    config,
    method: "POST",
    path: "/scim/v2/Users",
    query: {
      ...(attributes !== undefined ? { attributes: attributes.join(",") } : {}),
      ...(excludedAttributes !== undefined ? { excludedAttributes: excludedAttributes.join(",") } : {}),
    },
    body: user,
  })
}
