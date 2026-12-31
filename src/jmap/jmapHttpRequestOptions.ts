import type { JmapClientConfig } from "./jmapClientConfigSchema.js"

export type JmapHttpRequestBody =
  | { readonly kind: "json"; readonly value: unknown }
  | { readonly kind: "raw"; readonly value: Uint8Array | string; readonly contentType: string }
  | { readonly kind: "form"; readonly value: Record<string, string> }

export type JmapHttpResponseType = "json" | "text" | "bytes" | "void" | "stream" | "redirect"

export type JmapHttpRequestOptions = {
  config: JmapClientConfig
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  path: string
  query?: Record<string, string | number | boolean | readonly string[] | undefined | null>
  body?: JmapHttpRequestBody
  auth?: boolean
  responseType?: JmapHttpResponseType
  headers?: Record<string, string>
}
