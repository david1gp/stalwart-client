import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorPollAnswerSchema, visitorPollPathSchema, visitorPollTokenSchema } from "./visitorPollSchemas.js"

export const visitorPollVoteOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: visitorPollPathSchema,
  token: a.optional(visitorPollTokenSchema),
  responseId: a.optional(a.string()),
  name: a.optional(a.string()),
  email: a.optional(a.string()),
  votes: a.optional(a.record(a.string(), visitorPollAnswerSchema)),
  availability: a.optional(a.string()),
  decline: a.optional(a.boolean()),
  followVotes: a.optional(a.boolean()),
  wantsReminders: a.optional(a.boolean()),
  wantsFinal: a.optional(a.boolean()),
  holds: a.optional(a.boolean()),
  locale: a.optional(a.string()),
  pow: visitorSchedulingPowSolutionSchema,
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorPollVoteOptions = a.InferInput<typeof visitorPollVoteOptionsSchema>
