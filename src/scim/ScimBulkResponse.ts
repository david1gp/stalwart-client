import type { ScimError } from "./ScimError.js"
export type ScimBulkOperationResponse = {
  method?: "POST" | "PUT" | "PATCH" | "DELETE"
  bulkId?: string
  version?: string
  location?: string
  status?: string | number
  response?: ScimError
}

export type ScimBulkResponse = {
  schemas: string[]
  Operations: ScimBulkOperationResponse[]
}
