export type EmailHeaderForm = "asText" | "asAddresses" | "asGroupedAddresses" | "asMessageIds" | "asDate" | "asURLs"

export function emailHeaderProperty(name: string, form?: EmailHeaderForm): string {
  return form === undefined ? `header:${name}` : `header:${name}:${form}`
}
