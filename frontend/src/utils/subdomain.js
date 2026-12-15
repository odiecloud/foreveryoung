const isLocalHost = (host) => {
  if (!host) return true
  return host === 'localhost' || host === '127.0.0.1' || host === '::1' || /^\d+\.\d+\.\d+\.\d+$/.test(host)
}

const getRootDomain = (host) => {
  if (!host || isLocalHost(host) || host.endsWith('.forveryoungtours.pages.dev') || host === 'forveryoungtours.pages.dev') return null

  const parts = host.split('.').filter(Boolean)
  if (parts.length < 2) return host

  const withoutWww = parts[0] === 'www' ? parts.slice(1) : parts
  return withoutWww.length >= 2 ? withoutWww.slice(-2).join('.') : withoutWww.join('.')
}

export const getSubdomainSlug = () => {
  if (typeof window === 'undefined') return null
  const host = window.location.hostname
  if (!host || isLocalHost(host) || host === 'forveryoungtours.pages.dev' || host.endsWith('.forveryoungtours.pages.dev')) return null

  const parts = host.split('.').filter(Boolean)
  if (parts.length < 3) return null

  const sub = parts[0]
  if (!sub || sub === 'www') return null
  return sub
}

const normalizeHostSubdomain = (subdomain) => {
  if (!subdomain) return subdomain
  if (subdomain.startsWith('visit-')) return `discover-${subdomain.slice(6)}`
  return subdomain
}

export const buildSubdomainUrl = (subdomain, pathname = '/', options = {}) => {
  if (!subdomain) return pathname || '/'

  if (typeof window === 'undefined' && !options.host) {
    return pathname || '/'
  }

  const host = options.host || (typeof window !== 'undefined' ? window.location.hostname : '')
  const protocol = options.protocol || (typeof window !== 'undefined' ? window.location.protocol : 'https:')
  const port = options.port ?? (typeof window !== 'undefined' ? window.location.port : '')

  if (isLocalHost(host)) {
    const normalizedPath = pathname && pathname !== '/' ? pathname : ''
    return `/subdomains/country/${normalizeHostSubdomain(subdomain)}${normalizedPath}`
  }

  const rootDomain = getRootDomain(host)
  if (!rootDomain) {
    const normalizedPath = pathname && pathname !== '/' ? pathname : ''
    return `/subdomains/country/${normalizeHostSubdomain(subdomain)}${normalizedPath}`
  }

  const normalizedPath = pathname && pathname !== '/' ? pathname : '/'
  const portSuffix = port ? `:${port}` : ''
  const targetSubdomain = normalizeHostSubdomain(subdomain)
  return `${protocol}//${targetSubdomain}.${rootDomain}${portSuffix}${normalizedPath}`
}

export const buildCountryPageUrl = (countrySlug) => buildSubdomainUrl(countrySlug, '/')
export const buildCountryTourUrl = (countrySlug, tourId) => buildSubdomainUrl(countrySlug, `/tour/${tourId}`)
