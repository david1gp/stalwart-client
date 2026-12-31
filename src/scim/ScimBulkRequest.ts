export type ScimBulkOperation = {
  method: "POST" | "PUT" | "PATCH" | "DELETE"
  path: string
  bulkId?: string
  version?: string
  data?: unknown
}

export type ScimBulkRequest = {
  schemas?: string[]
  failOnErrors?: number
  Operations: ScimBulkOperation[]
}
