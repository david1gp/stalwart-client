import type { RegistryObjectType } from "./generated/RegistryObjectType.js"

export function registryMethodName(objectType: RegistryObjectType, verb: "get" | "set" | "query"): string {
  return `x:${objectType}/${verb}`
}
