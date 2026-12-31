export type Quota = {
  id: string
  resourceType?: string
  used?: number
  warnLimit?: number | null
  softLimit?: number | null
  hardLimit?: number | null
  scope?: string
  name?: string
  description?: string
  types?: readonly string[]
}
