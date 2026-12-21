import type { CommandContext } from "@stricli/core"
import { cliRunApi } from "../../cli/cliRunApi.js"
import type { StalwartClientConfig } from "../../client/stalwartClientConfigSchema.js"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { type VisitorCliConfigFlags, visitorCliConfigFlags } from "./visitorSchedulingFlags.js"

/**
 * Runs a visitor call from a CLI command. Only the visitor config (`--baseUrl`) reaches config loading, via
 * `visitorCliConfigFlags`. The command's own `--token` (an edit or verify link token) is never read as the
 * admin `STALWART_TOKEN`, and the visitor routes never send admin credentials anyway.
 */
export async function visitorRunApi<T>(
  ctx: CommandContext,
  flags: VisitorCliConfigFlags,
  fn: (config: StalwartClientConfig) => VisitorSchedulingPromiseResult<T>,
  mapData?: (data: T) => unknown,
): Promise<void> {
  await cliRunApi(ctx, visitorCliConfigFlags(flags), fn, mapData)
}
