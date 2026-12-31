import type { Mdn } from "./Mdn.js"

export type MdnParseResponse = {
  accountId: string | number
  parsed?: Record<string, Mdn>
  notParsable?: readonly string[]
  notFound?: readonly unknown[]
}
