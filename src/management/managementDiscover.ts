import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { OidcDiscoveryDocument } from "../oauth/OidcDiscoveryDocument.js"
import { type ManagementDiscoverOptions, managementDiscoverOptionsSchema } from "./managementDiscoverOptionsSchema.js"

export async function managementDiscover(options: ManagementDiscoverOptions): PromiseResult<OidcDiscoveryDocument> {
  const op = "managementDiscover"
  const parsed = a.safeParse(managementDiscoverOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return jmapHttpRequest<OidcDiscoveryDocument>({
    config: parsed.output.config,
    method: "GET",
    path: `/api/discover/${encodeURIComponent(parsed.output.email)}`,
    auth: false,
  })
}
