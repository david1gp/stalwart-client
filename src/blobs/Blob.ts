export type Blob = {
  id: string
  blobId?: string
  size?: number
  type?: string
  isEncodingProblem?: boolean
  isTruncated?: boolean
  [property: string]: unknown
}
