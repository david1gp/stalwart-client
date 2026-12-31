import type { ScimMeta } from "./ScimMeta.js"
export type ScimGroupMember = {
  value?: string
  $ref?: string
  display?: string
  type?: string
}

export type ScimGroup = {
  schemas?: string[]
  id?: string
  externalId?: string
  displayName?: string
  members?: ScimGroupMember[]
  meta?: ScimMeta
  [extension: string]: unknown
}
