import React, { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import SubdomainTourDetail from './SubdomainTourDetail'
import ProtectedRoute from '../../components/ProtectedRoute'
import Login from '../Login'
import Register from '../Register'
import UserDashboard from '../UserDashboard'
import CountryPage from './africa/CountryPage'

// ── Country slug → display name (all 133 DB countries) ────────────
const COUNTRY_NAME_MAP = {
  // Africa – East
  'visit-rw': 'Rwanda',       'visit-ke': 'Kenya',         'visit-tz': 'Tanzania',
  'visit-ug': 'Uganda',       'visit-et': 'Ethiopia',      'visit-bi': 'Burundi',
  'visit-dj': 'Djibouti',     'visit-er': 'Eritrea',       'visit-so': 'Somalia',
  'visit-ss': 'South Sudan',
  // Africa – West
  'visit-ng': 'Nigeria',      'visit-gh': 'Ghana',         'visit-sn': 'Senegal',
  'visit-ci': 'Ivory Coast',  'visit-cm': 'Cameroon',      'visit-ml': 'Mali',
  'visit-bf': 'Burkina Faso', 'visit-gn': 'Guinea',        'visit-bj': 'Benin',
  'visit-tg': 'Togo',         'visit-sl': 'Sierra Leone',  'visit-gm': 'Gambia',
  'visit-cv': 'Cape Verde',
  // Africa – North
  'visit-eg': 'Egypt',        'visit-ma': 'Morocco',       'visit-tn': 'Tunisia',
  'visit-dz': 'Algeria',      'visit-ly': 'Libya',         'visit-sd': 'Sudan',
  // Africa – Southern
  'visit-za': 'South Africa', 'visit-zw': 'Zimbabwe',      'visit-zm': 'Zambia',
  'visit-mz': 'Mozambique',   'visit-bw': 'Botswana',      'visit-na': 'Namibia',
  'visit-mg': 'Madagascar',   'visit-mw': 'Malawi',        'visit-ao': 'Angola',
  'visit-ls': 'Lesotho',      'visit-sz': 'Eswatini',      'visit-mu': 'Mauritius',
  'visit-sc': 'Seychelles',   'visit-km': 'Comoros',
  // Africa – Central
  'visit-cd': 'DR Congo',     'visit-cg': 'Republic of Congo', 'visit-ga': 'Gabon',
  'visit-cf': 'Central African Republic', 'visit-gq': 'Equatorial Guinea',
  'visit-st': 'São Tomé and Príncipe',
  // Middle East
  'visit-ae': 'United Arab Emirates', 'visit-sa': 'Saudi Arabia',
  'visit-jo': 'Jordan',       'visit-om': 'Oman',          'visit-qa': 'Qatar',
  'visit-il': 'Israel',       'visit-lb': 'Lebanon',
  // South Asia
  'visit-in': 'India',        'visit-np': 'Nepal',         'visit-lk': 'Sri Lanka',
  'visit-mv': 'Maldives',     'visit-bt': 'Bhutan',        'visit-bd': 'Bangladesh',
  'visit-pk': 'Pakistan',
  // Southeast Asia
  'visit-th': 'Thailand',     'visit-vn': 'Vietnam',       'visit-id': 'Indonesia',
  'visit-ph': 'Philippines',  'visit-my': 'Malaysia',      'visit-kh': 'Cambodia',
  'visit-mm': 'Myanmar',      'visit-la': 'Laos',          'visit-sg': 'Singapore',
  // East Asia
  'visit-jp': 'Japan',        'visit-cn': 'China',         'visit-kr': 'South Korea',
  'visit-tw': 'Taiwan',       'visit-mn': 'Mongolia',
  // Oceania
  'visit-au': 'Australia',    'visit-nz': 'New Zealand',   'visit-fj': 'Fiji',
  'visit-pg': 'Papua New Guinea', 'visit-vu': 'Vanuatu',   'visit-ws': 'Samoa',
  // North America
  'visit-us': 'United States', 'visit-ca': 'Canada',       'visit-mx': 'Mexico',
  // Caribbean
  'visit-jm': 'Jamaica',      'visit-cu': 'Cuba',          'visit-tt': 'Trinidad and Tobago',
  'visit-bb': 'Barbados',     'visit-bs': 'Bahamas',       'visit-do': 'Dominican Republic',
  'visit-lc': 'Saint Lucia',
  // South America
  'visit-br': 'Brazil',       'visit-ar': 'Argentina',     'visit-pe': 'Peru',
  'visit-co': 'Colombia',     'visit-cl': 'Chile',         'visit-ec': 'Ecuador',
  'visit-bo': 'Bolivia',
  // Western Europe
  'visit-fr': 'France',       'visit-de': 'Germany',       'visit-it': 'Italy',
  'visit-es': 'Spain',        'visit-pt': 'Portugal',      'visit-gb': 'United Kingdom',
  'visit-nl': 'Netherlands',  'visit-be': 'Belgium',       'visit-ch': 'Switzerland',
  'visit-at': 'Austria',      'visit-ie': 'Ireland',       'visit-lu': 'Luxembourg',
  // Northern Europe
  'visit-no': 'Norway',       'visit-se': 'Sweden',        'visit-dk': 'Denmark',
  'visit-fi': 'Finland',      'visit-is': 'Iceland',       'visit-ee': 'Estonia',
  'visit-lv': 'Latvia',       'visit-lt': 'Lithuania',
  // Southern Europe
  'visit-gr': 'Greece',       'visit-tr': 'Turkey',        'visit-hr': 'Croatia',
  'visit-cy': 'Cyprus',       'visit-mt': 'Malta',         'visit-me': 'Montenegro',
  // Eastern Europe
  'visit-pl': 'Poland',       'visit-cz': 'Czech Republic', 'visit-hu': 'Hungary',
  'visit-ro': 'Romania',      'visit-bg': 'Bulgaria',      'visit-rs': 'Serbia',
  'visit-sk': 'Slovakia',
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
  'visit-rw': lazy(() => import('./africa/rwanda')),
  'visit-ke': lazy(() => import('./africa/kenya')),
  'visit-tz': lazy(() => import('./africa/tanzania')),
  'visit-gh': lazy(() => import('./africa/ghana')),
  'visit-za': lazy(() => import('./africa/south-africa')),
  'visit-ma': lazy(() => import('./africa/morocco')),
  'visit-ug': lazy(() => import('./africa/uganda')),
  'visit-ng': lazy(() => import('./africa/nigeria')),
  'visit-eg': lazy(() => import('./africa/egypt')),
  'visit-ca': lazy(() => import('./north-america/canada')),
  'visit-us': lazy(() => import('./north-america/usa')),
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
  const Component = PAGE_MAP[subdomain]
  // Any visit-xx slug not in PAGE_MAP gets the universal CountryPage
  const isCountrySlug = subdomain.startsWith('visit-') && COUNTRY_NAME_MAP[subdomain]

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
    : <CountryPage countrySlug={subdomain} />

  return (
    <Routes>
      <Route path="/" element={PageElement} />
      <Route path="/tour/:tourId" element={
        <Suspense fallback={<Loader />}><SubdomainTourDetail subdomain={subdomain} /></Suspense>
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
