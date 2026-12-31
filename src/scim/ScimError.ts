export type ScimError = {
  schemas: string[]
  status: string | number
  scimType?: string
  detail?: string
}
