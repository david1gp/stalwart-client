import { createResultError, type Result } from "#result"
import { stalwartClientConfig } from "./stalwartClientConfig.js"
import type { StalwartClientConfig } from "./stalwartClientConfigSchema.js"

export function stalwartClientFromEnv(
  env: Record<string, string | undefined> = process.env,
): Result<StalwartClientConfig> {
  const op = "stalwartClientFromEnv"
  const baseUrl = env.STALWART_BASE_URL
  if (!baseUrl) {
    return createResultError(op, "STALWART_BASE_URL is required")
  }

  const timeoutRaw = env.STALWART_TIMEOUT_MS
  const retriesRaw = env.STALWART_RETRIES
  const timeoutMs = timeoutRaw !== undefined && timeoutRaw !== "" ? Number(timeoutRaw) : undefined
  const retries = retriesRaw !== undefined && retriesRaw !== "" ? Number(retriesRaw) : undefined

  return stalwartClientConfig({
    baseUrl,
    username: env.STALWART_USERNAME || undefined,
    password: env.STALWART_PASSWORD || undefined,
    token: env.STALWART_TOKEN || undefined,
    accountId: env.STALWART_ACCOUNT_ID || undefined,
    timeoutMs: timeoutMs !== undefined && !Number.isNaN(timeoutMs) ? timeoutMs : undefined,
    retries: retries !== undefined && !Number.isNaN(retries) ? retries : undefined,
  })
}
