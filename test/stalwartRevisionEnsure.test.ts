import { afterAll, expect, test } from "bun:test"
import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { stalwartRevisionEnsure } from "../scripts/stalwartRevisionEnsure.js"

const root = mkdtempSync(join(tmpdir(), "stalwart-revision-"))
afterAll(() => rmSync(root, { recursive: true, force: true }))

function git(repo: string, ...args: string[]): string {
  const run = Bun.spawnSync(["git", "-C", repo, "-c", "user.name=t", "-c", "user.email=t@t", ...args])
  if (run.exitCode !== 0) throw new Error(run.stderr.toString())
  return run.stdout.toString().trim()
}

test("a commit missing from a shallow mirror is fetched alone, without tags", () => {
  const origin = join(root, "origin")
  const mirror = join(root, "mirror")
  git(root, "init", "-q", "-b", "main", origin)
  git(origin, "commit", "-q", "--allow-empty", "-m", "old")
  git(origin, "tag", "v1")
  const old = git(origin, "rev-parse", "HEAD")
  git(origin, "commit", "-q", "--allow-empty", "-m", "new")
  git(root, "clone", "-q", "--depth=1", "--no-tags", `file://${origin}`, mirror)

  expect(stalwartRevisionEnsure(mirror, old)).toEqual({ success: true, data: old })
  expect(git(mirror, "cat-file", "-t", old)).toBe("commit")
  expect(git(mirror, "tag")).toBe("")
})

test("an unobtainable commit ends with an error naming the hash", () => {
  const missing = "0".repeat(40)
  const full = stalwartRevisionEnsure(join(root, "mirror"), missing)
  expect(full.success ? "" : full.errorMessage).toContain(`cannot fetch ${missing}`)
  const short = stalwartRevisionEnsure(join(root, "mirror"), "abcdef012")
  expect(short.success ? "" : short.errorMessage).toContain("full 40-character")
})
