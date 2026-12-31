export type ScimPatchOperation = {
  op: "add" | "remove" | "replace"
  path?: string
  value?: unknown
}

export type ScimPatchRequest = {
  schemas?: string[]
  Operations: ScimPatchOperation[]
}
