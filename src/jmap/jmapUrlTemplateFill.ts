export function jmapUrlTemplateFill(template: string, vars: Readonly<Record<string, string>>): string {
  return template.replace(/\{([A-Za-z0-9_]+)\}/g, (match, name: string) => {
    const value = vars[name]
    return value === undefined ? match : encodeURIComponent(value)
  })
}
