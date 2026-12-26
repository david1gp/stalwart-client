# @adaptive-ds/stalwart-client

Run your Stalwart mail server from TypeScript: send mail, manage calendars and contacts, and automate every server setting — all type-safe, all from one package.

Full JMAP coverage (mail, MDN disposition notifications, calendars, availability, address books, files, sharing, quotas, push, object metadata) plus the complete Stalwart management registry (140 object types), passkey login support, OAuth/OIDC, SCIM 2.0, and live telemetry. Every fallible call returns a `Result`, every input and response is Valibot-validated, and everything is also available as a JSON CLI.

Compatible with Stalwart v1.3.2 (the deployed release; other versions are not targeted). The registry types are generated from the server's machine-readable schema (never vendored); see [Development and testing](#development-and-testing) for the exact regeneration commands.

[![npm](https://img.shields.io/npm/v/%40adaptive-ds%2Fstalwart-client)](https://www.npmjs.com/package/@adaptive-ds/stalwart-client)
[![license](https://img.shields.io/npm/l/%40adaptive-ds%2Fstalwart-client)](./LICENSE)

## Quick links

- [Install](#install)
- [Library quick start](#library-quick-start)
- [What it covers](#what-it-covers)
- [Mail](#mail)
- [Groupware](#groupware)
- [Server management (registry)](#server-management-registry)
- [OAuth, SCIM, and live telemetry](#oauth-scim-and-live-telemetry)
- [CLI](#cli)
- [Configuration](#configuration)
- [Validation and errors](#validation-and-errors)
- [Development and testing](#development-and-testing)
- [Stalwart documentation](https://stalw.art/docs)
- [GitHub repository](https://github.com/david1gp/stalwart-client)

## Install

The package targets Node.js 22+ and Bun 1.3+. The CLI executable is included in the package.

```sh
bun add @adaptive-ds/stalwart-client @adaptive-ds/result valibot
# or
npm install @adaptive-ds/stalwart-client @adaptive-ds/result valibot
```

`@adaptive-ds/result` and `valibot` are peer dependencies and must be installed by library consumers. `@stricli/core` is installed as the CLI's package dependency.

Run the CLI without a local install with Bun:

```sh
bunx --package @adaptive-ds/stalwart-client stalwart-client --help
```

## Library quick start

`stalwartClientFromEnv` reads `STALWART_*` variables and returns `Result<StalwartClientConfig>`. Check `success` before reading `data`; every operation returns a `PromiseResult` and follows the same pattern.

```ts
import { emailSend, jmapSessionGet, stalwartClientFromEnv } from "@adaptive-ds/stalwart-client"

const fromEnv = stalwartClientFromEnv()
if (!fromEnv.success) throw new Error(fromEnv.errorMessage)
const config = fromEnv.data

const session = await jmapSessionGet({ config })
if (!session.success) throw new Error(session.errorMessage)
console.log(session.data.primaryAccounts)

const sent = await emailSend({
  config,
  accountId: config.accountId ?? "main",
  identityId: "my-identity",
  mailboxIds: ["sent"],
  subject: "Hello from stalwart-client",
  to: [{ email: "friend@example.com" }],
  textBody: "Sent with a Result-typed JMAP client.",
})
if (!sent.success) console.error(`${sent.op}: ${sent.errorMessage}`)
```

Prefer explicit config over environment in long-lived services:

```ts
import { stalwartClientConfig } from "@adaptive-ds/stalwart-client"

const configured = stalwartClientConfig({
  baseUrl: "https://mail.example.com",
  username: "alice",
  password: process.env.STALWART_APP_PASSWORD ?? "",
})
if (!configured.success) throw new Error(configured.errorMessage)
```

## What it covers

- **Mail (JMAP)** — mailboxes, threads, emails (get/query/set/copy/import/parse/send), MDN disposition notifications (send/parse), search snippets, identities, submissions, vacation responses
- **Groupware (JMAP)** — principals and availability, calendars, calendar events and notifications, participant identities, Sieve scripts, blobs, quotas, push subscriptions, address books, contact cards, file nodes, share notifications
- **Transports** — JMAP over HTTP, EventSource (SSE), and WebSocket, plus blob upload/download
- **Server management (registry)** — all 140 generated Stalwart management object types (domains, DKIM, certificates, MTA, spam, Sieve, lookups, reports, telemetry, alerts and messaging gateways, storage, cluster, tasks, branding, groupware settings, OAuth grants, index queues, passkeys, mail rules, encryption, Exchange settings) plus 42 views, with typed get/set/query and a generic escape hatch for the rest
- **OAuth/OIDC** — discovery, device and authorization-code flows, PKCE helpers, token issuance and introspection, UserInfo, client registration, passkey login challenge transport (the WebAuthn ceremony itself happens in your browser or platform authenticator — the client only moves challenges and assertions)
- **SCIM 2.0** — users, groups, bulk, search, and service discovery
- **HTTP helpers** — `.well-known` discovery, Outlook autodiscover, contact forms, calendar RSVP pages, public branding (`GET /branding`), health and Prometheus metrics
- **Visitor scheduling (anonymous HTTP)** — all 24 public `POST /api/booking/*`, `POST /api/poll/*`, `POST /api/signin/*` and `POST /api/pow` routes of Stalwart v1.3.x: booking pages, holds, verification, manage/cancel/reschedule, polls, votes, comments and sign-in discovery and token exchange (see [Visitor scheduling](#visitor-scheduling))

One export per file, named after its subject (`emailGet`, not `getEmail`). Every operation is exported from the package root and is also importable by its bounded-context path, for example:

```ts
import { emailGet } from "@adaptive-ds/stalwart-client/emails/emailGet"
```

## Mail

Standard Mailbox/Thread/Email methods plus send/import conveniences:

```ts
import { emailGet, emailQuery } from "@adaptive-ds/stalwart-client"

const queried = await emailQuery({
  config,
  accountId: "main",
  filter: { inMailbox: "inbox", hasAttachment: false },
  sort: [{ property: "receivedAt", isAscending: false }],
  limit: 20,
})
if (!queried.success) throw new Error(queried.errorMessage)

const messages = await emailGet({
  config,
  accountId: "main",
  ids: queried.data.ids.slice(0, 5),
  properties: ["id", "subject", "from", "receivedAt", "preview"],
})
if (messages.success) console.log(messages.data.list)
```

```sh
stalwart-client email query --account-id main --filter-in-mailbox inbox --limit 20
stalwart-client email get --account-id main --id <email-id>
stalwart-client email send --account-id main --identity-id <id> --to friend@example.com --subject "Hi" --text-body "Hello"
```

## Groupware

Calendars, events, availability, contacts, files, and shares follow the same `Result` pattern:

```ts
import { calendarEventGet, principalGet } from "@adaptive-ds/stalwart-client"

const principals = await principalGet({ config, accountId: "main", ids: ["alice"] })
if (!principals.success) throw new Error(principals.errorMessage)

const events = await calendarEventGet({ config, accountId: "main", ids: ["event-id"] })
if (events.success) console.log(events.data.list)
```

```sh
stalwart-client calendar get --account-id main
stalwart-client calendar-event query --account-id main --limit 20
stalwart-client principal get --account-id main --id alice
stalwart-client contact query --account-id main --limit 20
stalwart-client file query --account-id main --limit 20
```

## Server management (registry)

The registry covers every Stalwart management object — domains, DKIM, certificates, MTA stages and routes, spam rules, DNS resolvers, storage, cluster, background tasks, and more. Use the typed per-area functions, or the generic `registryGet`/`registrySet`/`registryQuery` escape hatch for anything else:

```ts
import { registryGet } from "@adaptive-ds/stalwart-client"

const domain = await registryGet({
  config,
  type: "NetworkListener",
  id: "imap",
})
if (!domain.success) console.error(`${domain.op}: ${domain.errorMessage}`)
else console.log(domain.data)
```

```sh
stalwart-client registry types
stalwart-client registry get --type NetworkListener --id imap
stalwart-client domains domain get --id example.com
stalwart-client mta mta-route list
stalwart-client spam settings get
stalwart-client system branding get
stalwart-client telemetry messaging-gateway query
```

The public brand (`GET /branding`, anonymous) takes an optional host, language, and RSVP token:

```sh
stalwart-client public-brand get --domain mail.example.com --lang de
```

Registry writes need an admin account (the server rejects non-admins with `forbidden`).

## OAuth, SCIM, and live telemetry

```sh
stalwart-client oauth openid-configuration
stalwart-client oauth device-authorize --client-id <id>
stalwart-client scim user list
stalwart-client live delivery --help
stalwart-client mdn parse --account-id main --blob-ids <blob-id>
stalwart-client passkey registration-options --account-id main --current-secret-file ./secret.txt
```

Passkey assertions and passwords are sensitive input: prefer the file-based flags (`--login-file`, `--current-secret-file`) so secrets never appear in shell history. Write the file with `0600` permissions and delete it when done:

```sh
printf '%s' '{"type":"authCode","query":"...","consent":true}' > ./login.json
chmod 600 ./login.json
stalwart-client management login --login-file ./login.json
```

The client only transports WebAuthn challenges and assertions — it never performs the browser or platform ceremony itself.

```ts
import { mdnParse, passkeyRegistrationOptions } from "@adaptive-ds/stalwart-client"

const parsed = await mdnParse({ config, accountId: "main", blobIds: ["blob-id"] })
if (parsed.success) console.log(parsed.data)

const options = await passkeyRegistrationOptions({ config, accountId: "main" })
if (options.success) console.log(options.data.publicKey.rp.name)
```

```ts
import { scimUserGet } from "@adaptive-ds/stalwart-client"

const user = await scimUserGet({ config, id: "user-id" })
if (user.success) console.log(user.data)
```

## Visitor scheduling

The visitor-facing scheduling endpoints that a booking page, poll page or sign-in page calls are typed, anonymous operations. They never send the admin credentials (`token`, `username`, `password`). A signed-in visitor passes their own access token as `bearer`, obtained from `visitorSigninToken`.

- **Booking pages** — `visitorBookingPage`, `visitorBookingSlots`, `visitorBookingHold`, `visitorBookingBook`, `visitorBookingVerify`, `visitorBookingResend`, `visitorBookingManage`, `visitorBookingReschedule`, `visitorBookingCancel`, `visitorBookingPrefs`, `visitorBookingExport`, `visitorBookingErase`; `visitorBookingBusy` (signed-in host only)
- **Polls** — `visitorPollGet`, `visitorPollVote`, `visitorPollVerify`, `visitorPollResend`, `visitorPollComment`, `visitorPollRecover`, `visitorPollPrefs`; `visitorPollOrganizer` (signed-in organizer only)
- **Sign-in** — `visitorSigninDiscover`, `visitorSigninToken`
- **Proof-of-work** — `visitorPowChallenge`

The client does not solve proof-of-work challenges. Request a challenge for the protected action, solve it locally (`SHA-256(challenge + ":" + nonce)` must start with `difficulty` zero bits), and pass `{ challenge, nonce }` as `pow` on the action (`hold`, `book`, `resend`, `vote`, `comment`, `recover`). Use the returned `hold` token for `visitorBookingBook` or `visitorBookingReschedule`.

**Which token and which proof-of-work goes where** (checked against `crates/scheduling`):

- **Reschedule:** `visitorBookingHold` with `manage` (the manage token) returns a reschedule hold. Pass it to `visitorBookingReschedule` with the manage `token`. The hold's own PoW is the `hold` action. The reschedule `pow` is the **`book`** action (request `visitorPowChallenge` with `action: "book"` and the page `path`), not `hold`. A reschedule hold is refused by `visitorBookingBook` (`notAvailable`), and a hold from `path` or `link` is refused by `visitorBookingReschedule`.
- **Resend:** `visitorBookingResend` takes the **verify** token from the `visitorBookingBook` reply (`VerifyCode` or `VerifyResend`). The manage token is refused (`notAvailable`). `check: true` returns only the booking `status` and needs no PoW.
- **Opt-out (`visitorBookingPrefs`):** `optOut: true` is `forbidden` (403) unless the booking is verified (check `actions.optOut` in the manage reply first). It is one-way (`optOut: false` does nothing) and adds the booker's email to the server-wide public opt-out list, not only to this booking. Poll prefs `unsubscribeAll` is honoured only from a mailed prefs link (`forbidden` on an edit link).
- **Organizer (`visitorPollOrganizer`):** `bearer` is mandatory for every action, checked before the request. Only the poll's organizer may act, and only the creator may `delete`.

**Errors.** A failed call returns `success: false` with the usual `errorMessage`, `errorData` (the raw JSON body) and `statusCode`. The parsed server body is on `visitorError`: `error`, `now`, and where the server sends them `attemptsLeft` (`wrongCode`), `challenge` (`captchaRequired`), `retryAfter` (`rateLimited`), `reason` and `status` (`closed`, `taken`), `audience` (`signInRequired`) and `fields` (`invalid`). Match on `visitorError?.error`, not on the message.

```ts
const verified = await visitorBookingVerify({ config, token, code: "000000" })
if (!verified.success && verified.visitorError?.error === "wrongCode") {
  console.log(`attempts left: ${verified.visitorError.attemptsLeft}`)
}
```

```ts
import { visitorBookingSlots } from "@adaptive-ds/stalwart-client"

const slots = await visitorBookingSlots({
  config,
  path: "alice/intro",
  from: 1_800_000_000,
  to: 1_800_086_400,
  duration: 1800,
})
if (slots.success) console.log(slots.data.slots)
```

From the shell, the visitor commands need only `STALWART_BASE_URL` (or `--baseUrl`). The command's own `--token` (an edit or verify link token) is a request field and is never read as the admin `STALWART_TOKEN`. Structured inputs are JSON flags:

```sh
stalwart-client visitor-booking slots --path alice/intro --from 1800000000 --to 1800086400 --duration 1800
stalwart-client visitor-pow challenge --path alice/intro --action hold
stalwart-client visitor-booking hold --path alice/intro --start 1800003600 --duration 1800 --powJson '{"challenge":"…","nonce":42}'
stalwart-client visitor-poll vote --path alice/team-sync --name Bob --email bob@example.com --votesJson '{"o1":"yes"}'
stalwart-client visitor-signin discover --email bob@example.com
```

CLI groups: `visitor-booking` (13 commands), `visitor-poll` (8), `visitor-signin` (2) and `visitor-pow` (1).

## CLI

Install the package and run the `stalwart-client` executable:

```sh
bun add --global @adaptive-ds/stalwart-client
stalwart-client --help
```

When invoking the CLI directly with Bun, use `bun --no-env-file` so the CLI controls environment loading (for example, `bun --no-env-file ./dist/cli.js --help`). Node execution does not require this flag.

The CLI prints one JSON result per invocation. Successes go to stdout. Help also returns a successful JSON result. Failures go to stderr and exit with status 1.

Commands accept named options only. Positional values and JSON input are rejected. The CLI automatically loads `.env` from the current directory when it exists. Use the global `--env-path <path>` option to select another environment file; inherited process environment values take precedence over values from the file. A missing default `.env` is ignored, but an explicitly selected file must be readable.

Authentication is resolved in this order: explicit flags, `STALWART_USERNAME`/`STALWART_PASSWORD` (Basic, preferred when both are set), then `STALWART_TOKEN` (Bearer — OAuth access token or `API_…` key, used only when username/password are not both set).

```sh
export STALWART_BASE_URL=https://mail.example.com
export STALWART_USERNAME=alice
export STALWART_PASSWORD=your-app-password
stalwart-client session get
stalwart-client mailbox query --account-id main --limit 20
```

Use `--base-url` to target another server. Binary commands keep data out of the JSON result unless `--output` is supplied, in which case they write the file there:

```sh
stalwart-client blob upload --account-id main --content-type application/pdf --path ./invoice.pdf
stalwart-client blob download --account-id main --id <blob-id> --output ./downloaded.pdf
```

## Configuration

```dotenv
STALWART_BASE_URL=https://mail.example.com
STALWART_USERNAME=alice
STALWART_PASSWORD=replace-with-an-app-password
# STALWART_TOKEN=replace-with-a-bearer-token-or-api-key
# STALWART_ACCOUNT_ID=main
# STALWART_TIMEOUT_MS=30000
# STALWART_RETRIES=2
```

`STALWART_BASE_URL` is required (no trailing slash). `STALWART_TOKEN` accepts an OAuth access token or a Stalwart API key (starting with `API_`) and is used only when username/password are not both set. `STALWART_ACCOUNT_ID` is the default JMAP account used when an operation does not pass one.

## Validation and errors

Fallible functions return `Result<T>` or `PromiseResult<T>` from `#result`. Runtime inputs and JSON responses are validated with Valibot.

```ts
const result = await emailGet({ config, accountId: "main", ids: [] })
if (!result.success) {
  console.error(`${result.op}: ${result.errorMessage}`)
}
```

`errorData` on failures is always a JSON-stringified server payload (never an object). Transport, HTTP, timeout, and validation failures are returned as errors, not thrown — `try/catch` is for your own bugs, not for API errors.

## Upgrading to Stalwart v1.3.2

No API changes: there are no new endpoints, methods, types or fields. Only the registry schema differs:

- **Exchange:** the `x:Exchange.maxRequestSize` default is 67108864 bytes (was 52428800). Explicitly set values are kept.
- **Email:** the `x:Email.maxHeaderSize` description notes the 1 MiB cap.

## Upgrading to Stalwart v1.3.1

- **RSVP API moved:** `calendarRsvpSubmit` posts to `POST /api/rsvp` (was `/api/calendar/rsvp`). The reply is untagged: an invitation (`start` and `end` are Unix seconds, `attendee`, `attendees`) or `{ recorded }`. A bad or expired token is an HTTP error whose body has `error` (`invalidLink`, `expired`, `notAvailable`), so match on `errorData`, not on `type: "error"`. `lang` is a new optional field. The RSVP page is `GET /rsvp`; old `/calendar/rsvp?i=` links redirect until they expire.
- **Removed settings:** `trustedProvider` on OpenID Connect directories is gone. List the issuer's host name or address in the `tenantTrustedDestinations` system setting instead. `httpRsvpUrl` is removed as well.
- **Create payloads:** `accountId` is no longer part of the create object for `ArchivedEmail`, `ArchivedCalendarEvent`, `ArchivedContactCard`, `ArchivedFileNode`, `ArchivedSieveScript`, `MaskedEmail`, `PublicKey`, `SpamTrainingSample` and `OAuthGrant`. The client sends the owner as the JMAP account id (`accountId` option), so existing calls keep working; remove `accountId` from create JSON.
- **Calendar defaults:** `maxAttendees` defaults to 100 (was 20). Calendars also gain `maxBookingPages` and `maxPolls` (storage quotas `maxBookingPages`, `maxPolls`, and tenant `maxVideoProviders`).
- **New scheduling registry:** booking pages, bookings, booking profiles, booking slots (computed, get and query only), polls, poll responses, public opt-outs and video providers are typed under `scheduling` (`bookingGet`, `bookingPageSet`, `bookingProfileSet`, `pollQuery`, `videoProviderSet`, …; CLI `stalwart-client scheduling <object> get|query|set`). Domains gain `publicHostname` for the public booking and poll pages.
- **Visitor scheduling API is wrapped:** the visitor-facing JSON endpoints `POST /api/booking/*`, `POST /api/poll/*`, `POST /api/signin/*` and `POST /api/pow` are typed operations in this client (see [Visitor scheduling](#visitor-scheduling)). They are anonymous and never send admin credentials.
- **Permissions:** default roles from earlier versions lack the booking, poll and video permissions. Restart the server once with `STALWART_UPDATE_ROLE_PERMISSIONS=true` (then unset it), or those calls are refused.

## Upgrading to Stalwart v1.2.4

- **Alerts:** `emailAlert` is renamed `channel` (default `{"@type":"Disabled"}`). Email alerts keep working as the `Email` channel, so rewrite `{"emailAlert":{"@type":"Enabled",…}}` as `{"channel":{"@type":"Email",…}}`. The `Sms`, `WhatsApp`, `Telegram`, `Matrix` and `Slack` channels name a `x:MessagingGateway` (`telemetry messaging-gateway set` creates one); `Webhook`, `Ntfy`, `Gotify` and `PagerDuty` need none. A gateway that an alert still uses cannot be destroyed (`objectIsLinked`).
- **Logos and branding:** `logo` is removed from domains, tenants and the enterprise singleton. Use `branding` on domains and tenants, and `system branding set` for the server. `x:CalendarAlarm.template`, `x:CalendarScheduling.emailTemplate` and `httpRsvpTemplate` are removed; drop them from patches.
- **Archived items:** the archival fields (`accountId`, `archivedAt`, `blobId`, and the title, name, sender, subject, received or start time) are immutable. Patches that change them are refused.
- **Share notifications:** top-level `name` is now the shared object's name (a string). The sharer's name is `changedBy.name`.
- **Uploads:** `jmapUpload` and `blobHttpUpload` return `statusCode` 403 for a shared account the caller does not own, and 404 for an unknown or unshared account. Both carry the own-account hint in the error data (previously a generic 400).
- **Permissions:** the Administrator role needs `sysBrandingGet`, `sysBrandingUpdate` and `sysMessagingGateway*`. Existing servers add them through the recovery administrator or by restarting once with `STALWART_UPDATE_ROLE_PERMISSIONS=true`.

## Upgrading from client 0.3.x

- **Authenticated relay routes:** replace `authUsername` and `authSecret` with `auth`, and re-enter credentials after upgrading the server. For username/password use `{"@type":"Basic","username":"relay-user","secret":{"@type":"Value","secret":"…"}}`. The generated union also supports the server’s OAuth token/client variants. Use `mtaRouteSet` or `stalwart-client mta mta-route set --updateJson …`.
- **Archive retention:** replace `archiveDeletedItemsFor` with `archiveDeletedEmailsFor` in `dataRetentionSet`, `storage data-retention set --updateJson`, and other JSON payloads. Stalwart keeps stored values. Calendar events, contacts, files, and Sieve scripts have separate `archiveDeletedEventsFor`, `archiveDeletedContactsFor`, `archiveDeletedFilesFor`, and `archiveDeletedScriptsFor` windows. Archived Sieve script records no longer declare inline `contents`; use the record’s `blobId` to download the script.
- **New registry settings:** use the existing typed registry methods and CLI JSON flags for `DataRetention/DataBackup`, backup store maintenance, mirrored blob stores, configurable DKIM RSA key size, custom TLS and mTLS, and the `SpamFilterMaintenance` task with `maintenanceType: "updateRules"` (`tasks task set --createJson`). After upgrading Stalwart, run that task to update spam rules to 3.0.5 or later.
- **Blob downloads:** `blobDownload` and `blob download` accept `range` / `--range` (e.g. `bytes=0-99`) and optional `ifRange` / `--ifRange` (a strong ETag). Downloads still return bytes; an `If-Range` mismatch returns the full blob instead.
- **Log queries:** `logQuery` accepts server-side `level`, `event` and `timestamp` filters, including timestamp comparison keys such as `timestampIsGreaterThan`. The `telemetry log query` CLI supports `--level`, `--event`, `--after`, and `--before`.
- **Quotas:** `quotaGet` and `quotaQuery` automatically include advertised data capabilities. If you send an explicit raw JMAP `using` array, include the data capabilities whose quotas you want alongside `urn:ietf:params:jmap:quota`.

## Development and testing

Requirements are Bun 1.3+ and Node.js 22+.

```sh
bun install
bun run check    # format:check + type-check + 800+ unit tests
bun run build    # emit dist/
bun run test:e2e        # throwaway local Stalwart (start ops/local-stalwart/start.sh first)
bun run test:e2e:production  # explicitly targets live; tests mutate server data
```

Regenerate the derived sources from the Stalwart schema at tag v1.3.2 (commit `afc56f6ed`):

```sh
bun scripts/registryTypesGenerate.ts --schema-repo /opensource/stalwart --schema-rev afc56f6ed --out src/registry/generated
bun scripts/registryInventoryGenerate.ts  # paste stdout into docs/api-inventory.md §3
# /opensource/stalwart is shallow and tagless: a missing commit is fetched by itself (other revisions: full 40-character hash)
bun run index:generate  # after adding files; never edit src/index.ts by hand
```

Verify without a live server:

```sh
bun test test/registryTypesGenerate.test.ts test/indexFreshness.test.ts
```

`bun run registry:verify` additionally checks the generated types against a local Stalwart instance (reads `ops/local-stalwart/.env.local`, loopback only).

Conventions: one export per file named after it, subject-first names, bounded contexts under `src/` (generic JMAP core in `src/jmap/`, Stalwart layer in `src/client/`, one folder per API area). Run `bun run index:generate` after adding files; never edit `src/index.ts` by hand. The API contract is inventoried in [`docs/api-inventory.md`](./docs/api-inventory.md) and the agent conventions in [`docs/architecture.md`](./docs/architecture.md).
