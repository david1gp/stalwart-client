import type { JmapSession } from "./jmapSession.js"

export function jmapApiUrlResolve(session: Pick<JmapSession, "apiUrl">, configBaseUrl: string): string {
  const op = "jmapApiUrlResolve"
  try {
    const base = new URL(configBaseUrl)
    const api = new URL(session.apiUrl, base)
    return `${base.origin}${api.pathname}`
  } catch (error) {
    throw new Error(`[${op}] ${(error as Error).message}`)
  }
}
