import type { CommandContext } from "@stricli/core"
import { cliRunApi } from "../../cli/cliRunApi.js"
import type { StalwartClientConfig } from "../../client/stalwartClientConfigSchema.js"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { type VisitorCliConfigFlags, visitorCliConfigFlags } from "./visitorSchedulingFlags.js"

export async function visitorRunApi<T>(
  ctx: CommandContext,
  flags: VisitorCliConfigFlags,
  fn: (config: StalwartClientConfig) => VisitorSchedulingPromiseResult<T>,
  mapData?: (data: T) => unknown,
): Promise<void> {
  await cliRunApi(ctx, visitorCliConfigFlags(flags), fn, mapData)
}
