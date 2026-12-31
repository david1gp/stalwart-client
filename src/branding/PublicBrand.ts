import type { RegistryEnumBrandColorScheme } from "../registry/generated/RegistryEnumBrandColorScheme.js"
import type { RegistryEnumBrandCorners } from "../registry/generated/RegistryEnumBrandCorners.js"
import type { RegistryEnumBrandFont } from "../registry/generated/RegistryEnumBrandFont.js"
import type { RegistryEnumPublicLinkKind } from "../registry/generated/RegistryEnumPublicLinkKind.js"

export type PublicBrandPalette = {
  primary: string
  primaryHover: string
  primaryText: string
  ink: string
  tint: string
  tintStrong: string
}

export type PublicBrandStyle = {
  accentColor?: string
  accentColorDark?: string
  light?: PublicBrandPalette
  dark?: PublicBrandPalette
  font?: RegistryEnumBrandFont
  corners?: RegistryEnumBrandCorners
  colorScheme?: RegistryEnumBrandColorScheme
}

export type PublicBrandLink = {
  kind: RegistryEnumPublicLinkKind
  label: string
  url: string
}

export type PublicBrand = {
  displayName?: string
  logo?: string
  logoDark?: string
  icon?: string
  style?: PublicBrandStyle
  footerText?: string
  links: PublicBrandLink[]
  cookieNotice?: string
  hidePoweredBy: boolean
  poweredBy?: string
}
