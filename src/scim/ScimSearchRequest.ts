export type ScimSearchRequest = {
  schemas?: string[]
  attributes?: string[]
  excludedAttributes?: string[]
  filter?: string
  sortBy?: string
  sortOrder?: "ascending" | "descending"
  startIndex?: number
  count?: number
  cursor?: string
}
