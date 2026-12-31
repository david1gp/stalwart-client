import type { ScimMeta } from "./ScimMeta.js"
export type ScimUserName = {
  formatted?: string
  familyName?: string
  givenName?: string
  middleName?: string
  honorificPrefix?: string
  honorificSuffix?: string
}

export type ScimUserEmail = {
  value?: string
  display?: string
  type?: string
  primary?: boolean
}

export type ScimUserGroupRef = {
  value?: string
  $ref?: string
  display?: string
  type?: string
}

export type ScimUser = {
  schemas?: string[]
  id?: string
  externalId?: string
  userName?: string
  name?: ScimUserName
  displayName?: string
  active?: boolean
  emails?: ScimUserEmail[]
  locale?: string
  preferredLanguage?: string
  timezone?: string
  groups?: ScimUserGroupRef[]
  meta?: ScimMeta
  [extension: string]: unknown
}
