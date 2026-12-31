import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { ScimGroup } from "./ScimGroup.js"
import type { ScimListResponse } from "./ScimListResponse.js"
import { type ScimGroupQueryOptions, scimGroupQueryOptionsSchema } from "./scimGroupQueryOptionsSchema.js"
import { scimRequest } from "./scimRequest.js"

export async function scimGroupQuery(options: ScimGroupQueryOptions): PromiseResult<ScimListResponse<ScimGroup>> {
  const op = "scimGroupQuery"
  const parsed = a.safeParse(scimGroupQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, filter, sortBy, sortOrder, startIndex, count, cursor, attributes, excludedAttributes } = parsed.output
  return scimRequest<ScimListResponse<ScimGroup>>({
    op,
    config,
    method: "GET",
    path: "/scim/v2/Groups",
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
