import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { ScimListResponse } from "./ScimListResponse.js"
import type { ScimUser } from "./ScimUser.js"
import { scimRequest } from "./scimRequest.js"
import { type ScimUserQueryOptions, scimUserQueryOptionsSchema } from "./scimUserQueryOptionsSchema.js"

export async function scimUserQuery(options: ScimUserQueryOptions): PromiseResult<ScimListResponse<ScimUser>> {
  const op = "scimUserQuery"
  const parsed = a.safeParse(scimUserQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, filter, sortBy, sortOrder, startIndex, count, cursor, attributes, excludedAttributes } = parsed.output
  return scimRequest<ScimListResponse<ScimUser>>({
    op,
    config,
    method: "GET",
    path: "/scim/v2/Users",
    query: {
      ...(filter !== undefined ? { filter } : {}),
      ...(sortBy !== undefined ? { sortBy } : {}),
      ...(sortOrder !== undefined ? { sortOrder } : {}),
      ...(startIndex !== undefined ? { startIndex } : {}),
      ...(count !== undefined ? { count } : {}),
      ...(cursor !== undefined ? { cursor } : {}),
      ...(attributes !== undefined ? { attributes: attributes.join(",") } : {}),
      ...(excludedAttributes !== undefined ? { excludedAttributes: excludedAttributes.join(",") } : {}),
    },
  })
}
