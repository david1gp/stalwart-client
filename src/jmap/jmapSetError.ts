export type JmapSetError = {
  type: string
  description?: string
  properties?: readonly unknown[]
  [key: string]: unknown
}
