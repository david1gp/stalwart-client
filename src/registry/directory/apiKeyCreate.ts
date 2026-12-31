import * as a from "valibot"
import { createResult, createResultError, type PromiseResult } from "#result"
import { registrySet } from "../registrySet.js"
import { type ApiKeyCreateOptions, apiKeyCreateOptionsSchema } from "./apiKeyCreateOptionsSchema.js"

export async function apiKeyCreate(options: ApiKeyCreateOptions): PromiseResult<{ id: string; secret: string }> {
  const op = "apiKeyCreate"
  const parsed = a.safeParse(apiKeyCreateOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const created = await registrySet({
    config: parsed.output.config,
    objectType: "ApiKey" as const,
    ...(parsed.output.accountId !== undefined ? { accountId: parsed.output.accountId } : {}),
    create: {
      k1: {
        description: parsed.output.description ?? "stalwart-client",
        ...(parsed.output.expiresAt !== undefined ? { expiresAt: parsed.output.expiresAt } : {}),
        ...(parsed.output.allowedIps !== undefined ? { allowedIps: parsed.output.allowedIps } : {}),
        ...(parsed.output.permissions !== undefined ? { permissions: parsed.output.permissions } : {}),
      },
    },
  })
  if (!created.success) return created
  const record = created.data.created?.k1 as { id?: unknown; secret?: unknown } | undefined
  if (typeof record?.id !== "string" || typeof record.secret !== "string")
    return createResultError(op, "server did not return the credential id and secret", JSON.stringify(created.data))
  return createResult({ id: record.id, secret: record.secret })
}
