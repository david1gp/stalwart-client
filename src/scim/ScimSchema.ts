import type { ScimMeta } from "./ScimMeta.js"
export type ScimSchemaAttribute = {
  name?: string
  type?: string
  multiValued?: boolean
  required?: boolean
  caseExact?: boolean
  mutability?: string
  returned?: string
  uniqueness?: string
  description?: string
  canonicalValues?: string[]
  referenceTypes?: string[]
  subAttributes?: ScimSchemaAttribute[]
}

export type ScimSchema = {
  schemas: string[]
  id?: string
  name?: string
  description?: string
  attributes?: ScimSchemaAttribute[]
  meta?: ScimMeta
}
