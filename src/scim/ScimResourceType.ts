import type { ScimMeta } from "./ScimMeta.js"
export type ScimResourceType = {
  schemas: string[]
  id?: string
  name?: string
  description?: string
  endpoint?: string
  schema?: string
  schemaExtensions?: { schema?: string; required?: boolean }[]
  meta?: ScimMeta
}
