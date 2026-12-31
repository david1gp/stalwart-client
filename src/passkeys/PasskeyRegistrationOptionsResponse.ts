import type { PasskeyCreationOptions } from "./PasskeyCreationOptions.js"

export type PasskeyRegistrationOptionsResponse = {
  accountId: string
  publicKey: PasskeyCreationOptions
}
