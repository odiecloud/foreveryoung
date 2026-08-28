import React, { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import SubdomainTourDetail from './SubdomainTourDetail'
import ProtectedRoute from '../../components/ProtectedRoute'
import Login from '../Login'
import Register from '../Register'
import UserDashboard from '../UserDashboard'
import CountryPage, { CountryTabPage } from './africa/CountryPage'

// ── Country slug → display name (all 133 DB countries) ────────────
const COUNTRY_NAME_MAP = {
  // Africa – East
  'discover-rw': 'Rwanda',       'discover-ke': 'Kenya',         'discover-tz': 'Tanzania',
  'discover-ug': 'Uganda',       'discover-et': 'Ethiopia',      'discover-bi': 'Burundi',
  'discover-dj': 'Djibouti',     'discover-er': 'Eritrea',       'discover-so': 'Somalia',
  'discover-ss': 'South Sudan',
  // Africa – West
  'discover-ng': 'Nigeria',      'discover-gh': 'Ghana',         'discover-sn': 'Senegal',
  'discover-ci': 'Ivory Coast',  'discover-cm': 'Cameroon',      'discover-ml': 'Mali',
  'discover-bf': 'Burkina Faso', 'discover-gn': 'Guinea',        'discover-bj': 'Benin',
  'discover-tg': 'Togo',         'discover-sl': 'Sierra Leone',  'discover-gm': 'Gambia',
  'discover-cv': 'Cape Verde',
  // Africa – North
  'discover-eg': 'Egypt',        'discover-ma': 'Morocco',       'discover-tn': 'Tunisia',
  'discover-dz': 'Algeria',      'discover-ly': 'Libya',         'discover-sd': 'Sudan',
  // Africa – Southern
  'discover-za': 'South Africa', 'discover-zw': 'Zimbabwe',      'discover-zm': 'Zambia',
  'discover-mz': 'Mozambique',   'discover-bw': 'Botswana',      'discover-na': 'Namibia',
  'discover-mg': 'Madagascar',   'discover-mw': 'Malawi',        'discover-ao': 'Angola',
  'discover-ls': 'Lesotho',      'discover-sz': 'Eswatini',      'discover-mu': 'Mauritius',
  'discover-sc': 'Seychelles',   'discover-km': 'Comoros',
  // Africa – Central
  'discover-cd': 'DR Congo',     'discover-cg': 'Republic of Congo', 'discover-ga': 'Gabon',
  'discover-cf': 'Central African Republic', 'discover-gq': 'Equatorial Guinea',
  'discover-st': 'São Tomé and Príncipe',
  // Middle East
  'discover-ae': 'United Arab Emirates', 'discover-sa': 'Saudi Arabia',
  'discover-jor': 'Jordan',       'discover-om': 'Oman',          'discover-qa': 'Qatar',
  'discover-il': 'Israel',       'discover-lb': 'Lebanon',
  // South Asia
  'discover-in': 'India',        'discover-np': 'Nepal',         'discover-lk': 'Sri Lanka',
  'discover-mv': 'Maldives',     'discover-bt': 'Bhutan',        'discover-bd': 'Bangladesh',
  'discover-pk': 'Pakistan',
  // Southeast Asia
  'discover-th': 'Thailand',     'discover-vn': 'Vietnam',       'discover-id': 'Indonesia',
  'discover-ph': 'Philippines',  'discover-my': 'Malaysia',      'discover-kh': 'Cambodia',
  'discover-mm': 'Myanmar',      'discover-la': 'Laos',          'discover-sg': 'Singapore',
  // East Asia
  'discover-jp': 'Japan',        'discover-cn': 'China',         'discover-kr': 'South Korea',
  'discover-tw': 'Taiwan',       'discover-mn': 'Mongolia',
  // Oceania
  'discover-au': 'Australia',    'discover-nz': 'New Zealand',   'discover-fj': 'Fiji',
  'discover-pg': 'Papua New Guinea', 'discover-vu': 'Vanuatu',   'discover-ws': 'Samoa',
  // North America
  'discover-us': 'United States', 'discover-ca': 'Canada',       'discover-mx': 'Mexico',
  // Caribbean
  'discover-jm': 'Jamaica',      'discover-cu': 'Cuba',          'discover-tt': 'Trinidad and Tobago',
  'discover-bb': 'Barbados',     'discover-bs': 'Bahamas',       'discover-do': 'Dominican Republic',
  'discover-lc': 'Saint Lucia',
  // South America
  'discover-br': 'Brazil',       'discover-ar': 'Argentina',     'discover-pe': 'Peru',
  'discover-co': 'Colombia',     'discover-cl': 'Chile',         'discover-ec': 'Ecuador',
  'discover-bo': 'Bolivia',
  // Western Europe
  'discover-fr': 'France',       'discover-de': 'Germany',       'discover-it': 'Italy',
  'discover-es': 'Spain',        'discover-pt': 'Portugal',      'discover-gb': 'United Kingdom',
  'discover-nl': 'Netherlands',  'discover-be': 'Belgium',       'discover-ch': 'Switzerland',
  'discover-at': 'Austria',      'discover-ie': 'Ireland',       'discover-lu': 'Luxembourg',
  // Northern Europe
  'discover-no': 'Norway',       'discover-se': 'Sweden',        'discover-dk': 'Denmark',
  'discover-fi': 'Finland',      'discover-is': 'Iceland',       'discover-ee': 'Estonia',
  'discover-lv': 'Latvia',       'discover-lt': 'Lithuania',
  // Southern Europe
  'discover-gr': 'Greece',       'discover-tr': 'Turkey',        'discover-hr': 'Croatia',
  'discover-cy': 'Cyprus',       'discover-mt': 'Malta',         'discover-me': 'Montenegro',
  // Eastern Europe
  'discover-pl': 'Poland',       'discover-cz': 'Czech Republic', 'discover-hu': 'Hungary',
  'discover-ro': 'Romania',      'discover-bg': 'Bulgaria',      'discover-rs': 'Serbia',
  'discover-sk': 'Slovakia',
}

const PAGE_MAP = {
  // ── Continent pages ──────────────────────────────────────────────
  'africa':          lazy(() => import('./africa/Africa')),
  'caribbean':       lazy(() => import('./caribbean/Caribbean')),
  'europe':          lazy(() => import('./europe/Europe')),
  'asia':            lazy(() => import('./asia/Asia')),
  'north-america':   lazy(() => import('./north-america/NorthAmerica')),
  'south-america':   lazy(() => import('./south-america/SouthAmerica')),
  'central-america': lazy(() => import('./central-america/CentralAmerica')),
  'oceania':         lazy(() => import('./oceania/Oceania')),
  'middle-east':     lazy(() => import('./middle-east/MiddleEast')),

  // ── Country pages with dedicated rich pages ───────────────────
  'discover-rw': lazy(() => import('./africa/rwanda')),
  'discover-ke': lazy(() => import('./africa/kenya')),
  'discover-tz': lazy(() => import('./africa/tanzania')),
  'discover-gh': lazy(() => import('./africa/ghana')),
  'discover-za': lazy(() => import('./africa/south-africa')),
  'discover-ma': lazy(() => import('./africa/morocco')),
  'discover-ug': lazy(() => import('./africa/uganda')),
  'discover-ng': lazy(() => import('./africa/nigeria')),
  'discover-eg': lazy(() => import('./africa/egypt')),
  'discover-ca': lazy(() => import('./north-america/canada')),
  'discover-us': lazy(() => import('./north-america/usa')),
  'discover-jor': lazy(() => import('./middle-east/jordan')),
}

const LABEL_MAP = {
  africa:            'Africa',
  caribbean:         'The Caribbean',
  europe:            'Europe',
  asia:              'Asia',
  'north-america':   'North America',
  'south-america':   'South America',
  'central-america': 'Central America',
  oceania:           'Oceania',
  'middle-east':     'The Middle East',
  ...COUNTRY_NAME_MAP,
}

const Loader = () => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    height: '100vh', flexDirection: 'column', gap: '20px',
    background: 'linear-gradient(135deg, #0c1f32 0%, #0369a1 100%)',
    fontFamily: "'Inter', system-ui, sans-serif",
  }}>
    <div style={{
      width: '48px', height: '48px',
      border: '4px solid rgba(255,255,255,0.2)',
      borderTop: '4px solid white',
      borderRadius: '50%',
      animation: 'sd-spin 0.75s linear infinite',
    }} />
    <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem', fontWeight: 600, margin: 0 }}>
      Loading experience…
    </p>
    <style>{`@keyframes sd-spin { to { transform: rotate(360deg) } }`}</style>
  </div>
)

const SubdomainRouter = ({ subdomain }) => {
  // Public subdomain slugs are discover-*; also accept legacy visit-* hosts during the DNS transition
  const normalized = subdomain?.startsWith('visit-') ? `discover-${subdomain.slice(6)}` : subdomain
  const Component = PAGE_MAP[normalized]
  // Any discover-xx slug not in PAGE_MAP gets the universal CountryPage
  const isCountrySlug = normalized.startsWith('discover-') && COUNTRY_NAME_MAP[normalized]

  // Unknown subdomain — not a continent, not a known country
  if (!Component && !isCountrySlug) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        height: '100vh', flexDirection: 'column', gap: '16px',
        background: '#0c1f32', fontFamily: "'Inter', system-ui, sans-serif",
      }}>
        <h1 style={{ color: 'white', fontSize: '1.6rem', fontWeight: 900, margin: 0 }}>Page Not Found</h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', margin: 0 }}>Unknown subdomain: <code style={{ color: '#7dd3fc' }}>{subdomain}</code></p>
        <a href="https://iforeveryoungtours.com" style={{ color: '#7dd3fc', fontSize: '0.9rem', marginTop: '8px' }}>
          ← Return to main site
        </a>
      </div>
    )
  }

  const PageElement = Component
    ? <Suspense fallback={<Loader />}><Component /></Suspense>
    : <CountryPage countrySlug={normalized} />

  return (
    <Routes>
      <Route path="/" element={PageElement} />
      <Route path="/destinations" element={<CountryTabPage countrySlug={normalized} tab="destinations" />} />
      <Route path="/tours" element={<CountryTabPage countrySlug={normalized} tab="tours" />} />
      <Route path="/accommodations" element={<CountryTabPage countrySlug={normalized} tab="accommodations" />} />
      <Route path="/venues" element={<CountryTabPage countrySlug={normalized} tab="venues" />} />
      <Route path="/tour/:tourId" element={
        <Suspense fallback={<Loader />}><SubdomainTourDetail subdomain={normalized} /></Suspense>
      } />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={
        <ProtectedRoute><UserDashboard /></ProtectedRoute>
      } />
      <Route path="/admin/dashboard" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={PageElement} />
    </Routes>
  )
}

export default SubdomainRouter
