import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const robotsTxtOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type RobotsTxtOptions = a.InferInput<typeof robotsTxtOptionsSchema>
