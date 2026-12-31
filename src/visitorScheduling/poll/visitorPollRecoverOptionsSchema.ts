import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorPollPathSchema } from "./visitorPollSchemas.js"

export const visitorPollRecoverOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: visitorPollPathSchema,
  email: a.pipe(a.string(), a.minLength(1)),
  pow: visitorSchedulingPowSolutionSchema,
})

export type VisitorPollRecoverOptions = a.InferInput<typeof visitorPollRecoverOptionsSchema>
