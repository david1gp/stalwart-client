export type ScimListResponse<T> = {
  schemas: string[]
  totalResults: number
  itemsPerPage?: number
  startIndex?: number
  nextCursor?: string
  previousCursor?: string
  Resources: T[]
}
