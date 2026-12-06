const casePattern = /^#\/work\/([a-z0-9-]+)$/

export function caseIdFromHash(hash = window.location.hash): string | null {
  return hash.match(casePattern)?.[1] ?? null
}

export function caseHash(id: string): string {
  return `#/work/${id}`
}
