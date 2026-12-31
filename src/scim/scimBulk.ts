import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { ScimBulkResponse } from "./ScimBulkResponse.js"
import { type ScimBulkOptions, scimBulkOptionsSchema } from "./scimBulkOptionsSchema.js"
import { scimRequest } from "./scimRequest.js"

const scimBulkRequestSchemaUrn = "urn:ietf:params:scim:api:messages:2.0:BulkRequest"

export async function scimBulk(options: ScimBulkOptions): PromiseResult<ScimBulkResponse> {
  const op = "scimBulk"
  const parsed = a.safeParse(scimBulkOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, failOnErrors, operations } = parsed.output
  return scimRequest<ScimBulkResponse>({
    op,
    config,
    method: "POST",
    path: "/scim/v2/Bulk",
    body: {
      schemas: [scimBulkRequestSchemaUrn],
      ...(failOnErrors !== undefined ? { failOnErrors } : {}),
      Operations: operations.map((operation) => ({
        method: operation.method,
        path: operation.path,
        ...(operation.bulkId !== undefined ? { bulkId: operation.bulkId } : {}),
        ...(operation.version !== undefined ? { version: operation.version } : {}),
        ...(operation.data !== undefined ? { data: operation.data } : {}),
      })),
    },
  })
}
