import type { RegistryEnumBrandColorScheme } from "../registry/generated/RegistryEnumBrandColorScheme.js"
import type { RegistryEnumBrandCorners } from "../registry/generated/RegistryEnumBrandCorners.js"
import type { RegistryEnumBrandFont } from "../registry/generated/RegistryEnumBrandFont.js"
import type { RegistryEnumPublicLinkKind } from "../registry/generated/RegistryEnumPublicLinkKind.js"

/**
 * One color mode of the enterprise style (`PublicPalette`). Every color is a
 * `#rrggbb` hex string.
 */
export type PublicBrandPalette = {
  primary: string
  primaryHover: string
  primaryText: string
  ink: string
  tint: string
  tintStrong: string
}

/**
 * Enterprise style (`PublicStyle`, `crates/common/src/brand/public.rs`). Absent on
 * community builds and when no style field is set.
 */
export type PublicBrandStyle = {
  accentColor?: string
  accentColorDark?: string
  light?: PublicBrandPalette
  dark?: PublicBrandPalette
  font?: RegistryEnumBrandFont
  corners?: RegistryEnumBrandCorners
  colorScheme?: RegistryEnumBrandColorScheme
}

/** A legal or support link shown on the public pages. */
export type PublicBrandLink = {
  kind: RegistryEnumPublicLinkKind
  label: string
  url: string
}

/**
 * `GET /branding` response (`PublicBrand`, `crates/common/src/brand/public.rs`): the
 * branding the public login, consent, device and RSVP pages show for a host or RSVP
 * token. `logo`, `logoDark` and `icon` are server paths under `/branding/image/…`
 * (enterprise-only images, see `docs/api-inventory.md`); they are absent on community.
 */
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
