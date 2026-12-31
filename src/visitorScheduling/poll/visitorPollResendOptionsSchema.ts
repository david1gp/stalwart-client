import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorPollTokenSchema } from "./visitorPollSchemas.js"

export const visitorPollResendOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorPollTokenSchema,
  pow: visitorSchedulingPowSolutionSchema,
})

export type VisitorPollResendOptions = a.InferInput<typeof visitorPollResendOptionsSchema>
