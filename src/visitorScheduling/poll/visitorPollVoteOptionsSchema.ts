import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorPollAnswerSchema, visitorPollPathSchema, visitorPollTokenSchema } from "./visitorPollSchemas.js"

/**
 * Options for `visitorPollVote` (`VoteRequest`). Cast or change a response for the poll at `path`.
 * `token` edits an existing response; `responseId` names another response to edit when the poll allows it.
 * `votes` maps option key to answer for `times` polls; `availability` is the encoded grid for `grid` polls.
 * `decline` answers no to every option. `pow` solves the `vote` challenge when issued. `bearer` is read to identify
 * a signed-in voter.
 */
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
