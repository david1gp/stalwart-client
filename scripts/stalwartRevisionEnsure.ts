import { createResult, createResultError, type Result } from "#result"
import { stalwartSchemaRevision } from "./stalwartSchemaRevision.js"

/**
 * Makes a commit readable in a Stalwart mirror. The shared mirror is shallow and tagless, so a missing commit is
 * fetched alone (depth 1, no tags, no ref). Returns the revision to read.
 */
export function stalwartRevisionEnsure(repo: string, revision: string): Result<string> {
  const op = "stalwartRevisionEnsure"
  const git = (...args: string[]) => Bun.spawnSync(["git", "-C", repo, ...args], { stdout: "pipe", stderr: "pipe" })
  if (git("cat-file", "-e", `${revision}^{commit}`).exitCode === 0) return createResult(revision)
  // A server only hands out a commit by its full hash.
  const isFull = /^[0-9a-f]{40}$/.test(revision)
  const isPinned = revision.length >= 7 && stalwartSchemaRevision.startsWith(revision)
  if (!isFull && !isPinned) {
    return createResultError(op, `${revision} is not in ${repo}; pass the full 40-character commit hash to fetch it`)
  }
  const commit = isFull ? revision : stalwartSchemaRevision
  const fetched = git("fetch", "--depth=1", "--no-tags", "--no-write-fetch-head", "origin", commit)
  if (fetched.exitCode !== 0) {
    return createResultError(op, `cannot fetch ${commit} from origin of ${repo}: ${fetched.stderr.toString().trim()}`)
  }
  return createResult(commit)
}
