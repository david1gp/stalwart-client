import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { ScimListResponse } from "./ScimListResponse.js"
import type { ScimResourceType } from "./ScimResourceType.js"
import { scimRequest } from "./scimRequest.js"
import { type ScimResourceTypesOptions, scimResourceTypesOptionsSchema } from "./scimResourceTypesOptionsSchema.js"

export async function scimResourceTypes(
  options: ScimResourceTypesOptions,
): PromiseResult<ScimListResponse<ScimResourceType> | ScimResourceType> {
  const op = "scimResourceTypes"
  const parsed = a.safeParse(scimResourceTypesOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, name } = parsed.output
  return scimRequest<ScimListResponse<ScimResourceType> | ScimResourceType>({
    op,
    config,
    method: "GET",
    path: name === undefined ? "/scim/v2/ResourceTypes" : `/scim/v2/ResourceTypes/${encodeURIComponent(name)}`,
  })
}
