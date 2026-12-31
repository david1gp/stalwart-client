import type { JmapClientConfig } from "./jmapClientConfigSchema.js"

export function jmapAuthHeader(
  config: Pick<JmapClientConfig, "password" | "token" | "username">,
): Record<string, string> {
  if (config.username !== undefined && config.password !== undefined) {
    return { Authorization: `Basic ${Buffer.from(`${config.username}:${config.password}`).toString("base64")}` }
  }
  if (config.token !== undefined) {
    return { Authorization: `Bearer ${config.token}` }
  }
  return {}
}
