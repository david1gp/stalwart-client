export type Principal = {
  id: string
  type?: "individual" | "group" | "resource" | "location" | "other"
  name?: string
  description?: string | null
  email?: string
  timeZone?: string | null
  capabilities?: Record<string, unknown>
  accounts?: Record<string, unknown>
  [key: string]: unknown
}
