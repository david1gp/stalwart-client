import type { PasskeyAuthenticatorSelection } from "./PasskeyAuthenticatorSelection.js"
import type { PasskeyCredentialDescriptor } from "./PasskeyCredentialDescriptor.js"
import type { PasskeyCredentialParameters } from "./PasskeyCredentialParameters.js"
import type { PasskeyRpEntity } from "./PasskeyRpEntity.js"
import type { PasskeyUserEntity } from "./PasskeyUserEntity.js"

export type PasskeyCreationOptions = {
  rp: PasskeyRpEntity
  user: PasskeyUserEntity
  challenge: string
  pubKeyCredParams: PasskeyCredentialParameters[]
  timeout: number
  excludeCredentials: PasskeyCredentialDescriptor[]
  authenticatorSelection: PasskeyAuthenticatorSelection
  attestation: string
}
