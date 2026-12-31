import type { ScimMeta } from "./ScimMeta.js"
export type ScimSupported = {
  supported: boolean
}

export type ScimServiceProviderConfig = {
  schemas: string[]
  documentationUri?: string
  patch: ScimSupported
  bulk: ScimSupported & { maxOperations?: number; maxPayloadSize?: number }
  filter: ScimSupported & { maxResults?: number }
  changePassword: ScimSupported
  sort: ScimSupported
  etag: ScimSupported
  pagination?: ScimSupported & {
    cursor?: boolean
    index?: boolean
    defaultPaginationMethod?: "cursor" | "index"
    defaultPageSize?: number
    maxPageSize?: number
    cursorTimeout?: number
  }
  authenticationSchemes?: {
    type?: string
    name?: string
    description?: string
    specUri?: string
    documentationUri?: string
    primary?: boolean
  }[]
  interopProfileConformant?: boolean
  meta?: ScimMeta
}
