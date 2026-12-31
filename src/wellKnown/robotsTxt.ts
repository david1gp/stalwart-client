import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import { type RobotsTxtOptions, robotsTxtOptionsSchema } from "./robotsTxtOptionsSchema.js"

export async function robotsTxt(options: RobotsTxtOptions): PromiseResult<string> {
  const op = "robotsTxt"
  const parsed = a.safeParse(robotsTxtOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return jmapHttpRequest({
    config: parsed.output.config,
    method: "GET",
    path: "/robots.txt",
    responseType: "text",
    auth: false,
  })
}
