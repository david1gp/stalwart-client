import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { ScimGroup } from "./ScimGroup.js"
import { type ScimGroupCreateOptions, scimGroupCreateOptionsSchema } from "./scimGroupCreateOptionsSchema.js"
import { scimRequest } from "./scimRequest.js"

export async function scimGroupCreate(options: ScimGroupCreateOptions): PromiseResult<ScimGroup> {
  const op = "scimGroupCreate"
  const parsed = a.safeParse(scimGroupCreateOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, group, attributes, excludedAttributes } = parsed.output
  return scimRequest<ScimGroup>({
    op,
    config,
    method: "POST",
    path: "/scim/v2/Groups",
    query: {
      ...(attributes !== undefined ? { attributes: attributes.join(",") } : {}),
      ...(excludedAttributes !== undefined ? { excludedAttributes: excludedAttributes.join(",") } : {}),
    },
    body: group,
  })
}
