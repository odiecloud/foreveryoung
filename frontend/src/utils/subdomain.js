export const getSubdomainSlug = () => {
  if (typeof window === 'undefined') return null
  const host = window.location.hostname
  if (!host) return null
  if (host === 'localhost' || /^\d+\.\d+\.\d+\.\d+$/.test(host)) return null
  const parts = host.split('.').filter(Boolean)
  if (parts.length < 3) return null
  const sub = parts[0]
  if (!sub || sub === 'www') return null
  return sub
}
