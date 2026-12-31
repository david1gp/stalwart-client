import * as a from "valibot"
import { createResult, createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { AutodiscoverAccountProtocol, AutodiscoverResponse } from "./AutodiscoverResponse.js"
import { type AutodiscoverXmlOptions, autodiscoverXmlOptionsSchema } from "./autodiscoverXmlOptionsSchema.js"

export interface AutodiscoverXml {
  response: AutodiscoverResponse
  raw: string
}

function tagText(xml: string, tag: string): string {
  return xml.match(new RegExp(`<${tag}>([^<]*)</${tag}>`))?.[1] ?? ""
}

function autodiscoverXmlParse(raw: string): AutodiscoverResponse {
  const protocols: AutodiscoverAccountProtocol[] = [...raw.matchAll(/<Protocol>([\s\S]*?)<\/Protocol>/g)].map((m) => {
    const block = m[1] ?? ""
    return {
      type: tagText(block, "Type"),
      server: tagText(block, "Server"),
      port: Number(tagText(block, "Port")),
      loginName: tagText(block, "LoginName"),
      ssl: tagText(block, "SSL"),
    }
  })
  return {
    displayName: tagText(raw, "DisplayName"),
    emailAddress: tagText(raw, "AutoDiscoverSMTPAddress"),
    deploymentId: tagText(raw, "DeploymentId"),
    accountType: tagText(raw, "AccountType"),
    action: tagText(raw, "Action"),
    protocols,
  }
}

export async function autodiscoverXml(options: AutodiscoverXmlOptions): PromiseResult<AutodiscoverXml> {
  const op = "autodiscoverXml"
  const parsed = a.safeParse(autodiscoverXmlOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const raw = await jmapHttpRequest({
    config: parsed.output.config,
    method: "POST",
    path: "/autodiscover/autodiscover.xml",
    body: { kind: "raw", value: parsed.output.requestXml, contentType: "text/xml" },
    responseType: "text",
    auth: false,
  })
  if (!raw.success) return raw
  return createResult({ response: autodiscoverXmlParse(raw.data), raw: raw.data })
}
