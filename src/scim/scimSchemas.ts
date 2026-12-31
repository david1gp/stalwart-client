import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { ScimListResponse } from "./ScimListResponse.js"
import type { ScimSchema } from "./ScimSchema.js"
import { scimRequest } from "./scimRequest.js"
import { type ScimSchemasOptions, scimSchemasOptionsSchema } from "./scimSchemasOptionsSchema.js"

export async function scimSchemas(
  options: ScimSchemasOptions,
): PromiseResult<ScimListResponse<ScimSchema> | ScimSchema> {
  const op = "scimSchemas"
  const parsed = a.safeParse(scimSchemasOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, id } = parsed.output
  return scimRequest<ScimListResponse<ScimSchema> | ScimSchema>({
    op,
    config,
    method: "GET",
    path: id === undefined ? "/scim/v2/Schemas" : `/scim/v2/Schemas/${encodeURIComponent(id)}`,
  })
}
