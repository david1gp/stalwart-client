import { describe, expect, test } from "bun:test"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { stalwartClientApp } from "../src/cli/cliApp.js"

const repoRoot = join(import.meta.dir, "..")
const excludedExports = new Set([
  "PACKAGE_VERSION",
  "packageVersion",
  "bodyOmitUndefined",
  "jmapCapabilities",
  "jmapPaths",
  "stalwartCapabilityResolver",
  "stalwartClientConfig",
  "stalwartClientFromEnv",
  "stalwartMethodCall",
  "stalwartRequest",
  "jmapAccountIdResolve",
  "jmapApiUrlResolve",
  "jmapAuthHeader",
  "jmapClientConfig",
  "jmapHttpRequest",
  "jmapHttpRequestQueryString",
  "jmapHttpRequestUrl",
  "jmapDownload",
  "jmapMethodCapabilities",
  "jmapMetadataUsing",
  "emailHeaderProperty",
  "jmapSessionCacheClear",
  "jmapSessionCacheCreate",
  "jmapSetErrorCheck",
  "jmapUpload",
  "jmapUrlTemplateFill",
  // registry internals: helpers, not operations
  "registryMethodName",
  "registryObjectTypeSchema",
  // transport helper (like jmapHttpRequest), not an operation
  "scimRequest",
  "visitorSchedulingRequest",
  // response helper for visitorSchedulingRequest (adds `visitorError` to failed replies), not an operation
  "visitorSchedulingErrorTyped",
  // constant catalogs (data, not operations)
  "actionTypes",
  "dkimSignatureAlgorithms",
  "sseEventsCollect",
  "sseEventsParse",
])

function isOperationExport(name: string): boolean {
  if (excludedExports.has(name)) return false
  if (name.endsWith("Schema")) return false
  // accountId resolution helpers are library internals, not operations
  if (name.endsWith("AccountIdResolve") || name.startsWith("jmapAccountIdFor")) return false
  if (name.endsWith("Options")) return false
  if (name.endsWith("Result")) return false
  if (name.startsWith("Jmap")) return false
  if (name.startsWith("Sse")) return false
  if (name.startsWith("Core")) return false
  if (name === "cliJsonParse" || name === "cliJsonFlagParam") return false
  return /^[a-z]/.test(name)
}

async function readCommandSources(): Promise<readonly { path: string; source: string }[]> {
  const paths: string[] = []
  for await (const path of new Bun.Glob("src/**/cli/*Commands.ts").scan({ cwd: repoRoot })) paths.push(path)
  return Promise.all(paths.map(async (path) => ({ path, source: await readFile(join(repoRoot, path), "utf8") })))
}

type RouteMap = {
  getAllEntries: () => readonly { name: { original: string }; target: RouteTarget }[]
}

type RouteTarget = {
  getAllEntries?: () => readonly { name: { original: string }; target: RouteTarget }[]
  loader?: () => Promise<unknown>
}

async function loadReachableCommands(routeMap: RouteMap, path: string[] = []): Promise<string[]> {
  const commands: string[] = []
  for (const entry of routeMap.getAllEntries()) {
    const entryPath = [...path, entry.name.original]
    if (entry.target.loader !== undefined) {
      expect(typeof entry.target.loader).toBe("function")
      await entry.target.loader()
      commands.push(entryPath.join(" "))
      continue
    }
    if (entry.target.getAllEntries === undefined) throw new Error(`Unreachable route: ${entryPath.join(" ")}`)
    commands.push(...(await loadReachableCommands(entry.target as RouteMap, entryPath)))
  }
  return commands
}

function publicOperations(indexSource: string): readonly string[] {
  const operations: string[] = []
  const exportPattern = /^export \{ ([A-Za-z0-9_]+) \} from "([^"]+)"/gm
  for (const match of indexSource.matchAll(exportPattern)) {
    const operation = match[1]
    // Generated registry metadata (registryObjectTypes, registryViews, …) is data, not an operation.
    if (match[2]?.startsWith("./registry/generated/")) continue
    if (operation !== undefined && isOperationExport(operation)) operations.push(operation)
  }
  return operations
}

describe("CLI operation coverage", () => {
  test("every public library operation has an explicit reachable CLI command", async () => {
    const [indexSource, commandSources] = await Promise.all([
      readFile(join(repoRoot, "src/index.ts"), "utf8"),
      readCommandSources(),
    ])
    const commandSource = commandSources.map(({ source }) => source).join("\n")
    const operations = publicOperations(indexSource)
    // An op counts as wired when a Commands module calls it (`op(`) or hands it to a
    // route builder by reference (`getRoute("…", op)` / `[op, …]`).
    const missingOperations = operations.filter(
      (operation) => !new RegExp(`\\b${operation}\\s*\\(|[,(\\[]\\s*${operation}\\s*[,)\\]]`).test(commandSource),
    )
    const reachableCommands = await loadReachableCommands(stalwartClientApp.root as unknown as RouteMap)

    expect(missingOperations).toEqual([])
    expect(reachableCommands.length).toBeGreaterThan(0)
    expect(reachableCommands).toContain("session get")
    expect(reachableCommands).toContain("jmap call")
    expect(reachableCommands).toContain("jmap request")
    expect(reachableCommands).toContain("core echo")
    expect(operations).toContain("coreEcho")
    expect(operations).toContain("jmapMethodCall")
    expect(operations).toContain("jmapRequest")
    expect(operations).toContain("jmapSessionGet")
  })
})
