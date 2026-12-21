import { buildApplication, buildRouteMap } from "@stricli/core"
import { addressBooksCommands } from "../addressBooks/cli/addressBooksCommands.js"
import { autodiscoverCommands } from "../autodiscover/cli/autodiscoverCommands.js"
import { blobsCommands } from "../blobs/cli/blobsCommands.js"
import { publicBrandCommands } from "../branding/cli/publicBrandCommands.js"
import { calendarEventNotificationsCommands } from "../calendarEventNotifications/cli/calendarEventNotificationsCommands.js"
import { calendarEventsCommands } from "../calendarEvents/cli/calendarEventsCommands.js"
import { calendarRsvpCommands } from "../calendarRsvp/cli/calendarRsvpCommands.js"
import { calendarsCommands } from "../calendars/cli/calendarsCommands.js"
import { PACKAGE_VERSION } from "../client/PACKAGE_VERSION.js"
import { contactCardsCommands } from "../contactCards/cli/contactCardsCommands.js"
import { emailSubmissionCommands } from "../emailSubmissions/cli/emailSubmissionCommands.js"
import { emailCommands } from "../emails/cli/emailCommands.js"
import { eventSourceCommands } from "../eventSource/cli/eventSourceCommands.js"
import { fileNodesCommands } from "../fileNodes/cli/fileNodesCommands.js"
import { formsCommands } from "../forms/cli/formsCommands.js"
import { healthCommands } from "../health/cli/healthCommands.js"
import { identityCommands } from "../identities/cli/identityCommands.js"
import { coreCommands, jmapCommands, sessionCommands } from "../jmap/cli/jmapCommands.js"
import { liveCommands } from "../live/cli/liveCommands.js"
import { mailboxCommands } from "../mailboxes/cli/mailboxCommands.js"
import { managementCommands } from "../management/cli/managementCommands.js"
import { mdnCommands } from "../mdn/cli/mdnCommands.js"
import { metricsCommands } from "../metrics/cli/metricsCommands.js"
import { oauthCommands } from "../oauth/cli/oauthCommands.js"
import { participantIdentitiesCommands } from "../participantIdentities/cli/participantIdentitiesCommands.js"
import { passkeysCommands } from "../passkeys/cli/passkeysCommands.js"
import { principalsCommands } from "../principals/cli/principalsCommands.js"
import { pushSubscriptionsCommands } from "../pushSubscriptions/cli/pushSubscriptionsCommands.js"
import { quotasCommands } from "../quotas/cli/quotasCommands.js"
import { actionsCommands } from "../registry/actions/cli/actionsCommands.js"
import { registryCommands } from "../registry/cli/registryCommands.js"
import { clusterCommands } from "../registry/cluster/cli/clusterCommands.js"
import { directoryCommands } from "../registry/directory/cli/directoryCommands.js"
import { domainsCommands } from "../registry/domains/cli/domainsCommands.js"
import { lookupCommands } from "../registry/lookups/cli/lookupCommands.js"
import { mtaCommands } from "../registry/mta/cli/mtaCommands.js"
import { reportSettingsCommands } from "../registry/reportSettings/cli/reportSettingsCommands.js"
import { reportsCommands } from "../registry/reports/cli/reportsCommands.js"
import { schedulingCommands } from "../registry/scheduling/cli/schedulingCommands.js"
import { sieveCommands } from "../registry/sieve/cli/sieveCommands.js"
import { spamCommands } from "../registry/spam/cli/spamCommands.js"
import { storageCommands } from "../registry/storage/cli/storageCommands.js"
import { sysGroupwareCommands } from "../registry/sysGroupware/cli/sysGroupwareCommands.js"
import { systemCommands } from "../registry/system/cli/systemCommands.js"
import { tasksCommands } from "../registry/tasks/cli/tasksCommands.js"
import { telemetryCommands } from "../registry/telemetry/cli/telemetryCommands.js"
import { scimCommands } from "../scim/cli/scimCommands.js"
import { searchSnippetCommands } from "../searchSnippets/cli/searchSnippetCommands.js"
import { shareNotificationsCommands } from "../shareNotifications/cli/shareNotificationsCommands.js"
import { sieveScriptsCommands } from "../sieveScripts/cli/sieveScriptsCommands.js"
import { threadCommands } from "../threads/cli/threadCommands.js"
import { vacationResponseCommands } from "../vacationResponses/cli/vacationResponseCommands.js"
import { visitorBookingCommands } from "../visitorScheduling/booking/cli/visitorBookingCommands.js"
import { visitorPollCommands } from "../visitorScheduling/poll/cli/visitorPollCommands.js"
import { visitorPowCommands } from "../visitorScheduling/pow/cli/visitorPowCommands.js"
import { visitorSigninCommands } from "../visitorScheduling/signin/cli/visitorSigninCommands.js"
import { webSocketCommands } from "../webSocket/cli/webSocketCommands.js"
import { wellKnownCommands } from "../wellKnown/cli/wellKnownCommands.js"
import { versionCommand } from "./versionCommand.js"

const routes = buildRouteMap({
  routes: {
    version: versionCommand,
    session: sessionCommands,
    jmap: jmapCommands,
    core: coreCommands,
    mailbox: mailboxCommands,
    thread: threadCommands,
    email: emailCommands,
    snippet: searchSnippetCommands,
    identity: identityCommands,
    submission: emailSubmissionCommands,
    vacation: vacationResponseCommands,
    mdn: mdnCommands,
    registry: registryCommands,
    oauth: oauthCommands,
    management: managementCommands,
    live: liveCommands,
    directory: directoryCommands,
    domains: domainsCommands,
    mta: mtaCommands,
    spam: spamCommands,
    "sieve-system": sieveCommands,
    lookup: lookupCommands,
    "report-settings": reportSettingsCommands,
    reports: reportsCommands,
    telemetry: telemetryCommands,
    scheduling: schedulingCommands,
    storage: storageCommands,
    system: systemCommands,
    actions: actionsCommands,
    cluster: clusterCommands,
    tasks: tasksCommands,
    "sys-groupware": sysGroupwareCommands,
    scim: scimCommands,
    "well-known": wellKnownCommands,
    autodiscover: autodiscoverCommands,
    forms: formsCommands,
    "calendar-rsvp": calendarRsvpCommands,
    "public-brand": publicBrandCommands,
    sieve: sieveScriptsCommands,
    blob: blobsCommands,
    quota: quotasCommands,
    push: pushSubscriptionsCommands,
    passkey: passkeysCommands,
    addressbook: addressBooksCommands,
    contact: contactCardsCommands,
    file: fileNodesCommands,
    share: shareNotificationsCommands,
    eventsource: eventSourceCommands,
    websocket: webSocketCommands,
    health: healthCommands,
    metrics: metricsCommands,
    principal: principalsCommands,
    calendar: calendarsCommands,
    "calendar-event": calendarEventsCommands,
    "calendar-event-notification": calendarEventNotificationsCommands,
    "participant-identity": participantIdentitiesCommands,
    "visitor-booking": visitorBookingCommands,
    "visitor-poll": visitorPollCommands,
    "visitor-signin": visitorSigninCommands,
    "visitor-pow": visitorPowCommands,
  },
  docs: {
    brief: "TypeScript client and CLI for the Stalwart mail server (JMAP + management API)",
  },
})

export const stalwartClientApp = buildApplication(routes, {
  name: "stalwart-client",
  versionInfo: {
    currentVersion: PACKAGE_VERSION,
  },
})
