import type { JmapSetError } from "./jmapSetError.js"

export type JmapCopyResponse<T = unknown> = {
  fromAccountId: string | number
  accountId: string | number
  created?: Record<string, T>
  notCreated?: Record<string, JmapSetError>
}
