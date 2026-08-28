import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AuthProvider } from './context/AuthContext'
import { DataCacheProvider } from './context/DataCacheContext'
import { SubscribeProvider } from './context/SubscribeContext'
import { TranslationProvider } from './context/TranslationContext'
import MainLayout from './layouts/MainLayout'
import ProtectedRoute from './components/ProtectedRoute'

// Main Pages
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Disclaimers from './pages/Disclaimers'
import Contact from './pages/Contact'
import Press from './pages/Press'
import Solutions from './pages/Solutions'

// Solutions Pages
import Trade from './pages/Solutions/Trade'
import BusinessOpportunities from './pages/Solutions/BusinessOpportunities'
import Investment from './pages/Solutions/Investment'
import Manufacturing from './pages/Solutions/Manufacturing'
import CareerOpportunities from './pages/Solutions/CareerOpportunities'
import Partnerships from './pages/Solutions/Partnerships'

// Tours & Travel Pages
import Tours from './pages/Tours'
import TourDetail from './pages/TourDetail'
import AllTours from './pages/ToursTravel/AllTours'
import SignatureCircuits from './pages/ToursTravel/SignatureCircuits'
import ByCountry from './pages/ToursTravel/ByCountry'
import ByCategory from './pages/ToursTravel/ByCategory'
import GroupTravel from './pages/ToursTravel/GroupTravel'
import CustomTours from './pages/ToursTravel/CustomTours'
import CorporateMICE from './pages/ToursTravel/CorporateMICE'
import TravelServices from './pages/ToursTravel/TravelServices'
import Travel from './pages/Travel'
import CreateYourOwnTour from './pages/CreateYourOwnTour'

// Resources Pages
import Resources from './pages/Resources'
import TravelGuides from './pages/Resources/TravelGuides'
import VisaRequirements from './pages/Resources/VisaRequirements'
import HealthSafety from './pages/Resources/HealthSafety'
import PackingLists from './pages/Resources/PackingLists'
import FAQs from './pages/Resources/FAQs'
import AffiliateToolkit from './pages/Resources/AffiliateToolkit'

// About Pages
import About from './pages/About'
import CompanyOverview from './pages/About/CompanyOverview'
import VisionMission from './pages/About/VisionMission'
import ODIECLOUDEcosystem from './pages/About/ODIECLOUDEcosystem'
import Leadership from './pages/About/Leadership'
import Governance from './pages/About/Governance'
import AboutCareers from './pages/About/Careers'

// Other Pages
import Shop from './pages/Shop'
import Blog from './pages/Blog'
import Calendar from './pages/Calendar'
import Membership from './pages/Membership'
import BecomeAnAdvisor from './pages/BecomeAnAdvisor'
import Opportunities from './pages/Opportunities'
import Experiences from './pages/Experiences'
import AdminDashboard from './pages/Admin/Dashboard'
import TourManagement from './pages/Admin/TourManagement'
import BlogManagement from './pages/Admin/BlogManagement'
import UserDashboard from './pages/UserDashboard'
import SubdomainRouter from './pages/subdomains/SubdomainRouter'
import SubdomainTourDetail from './pages/subdomains/SubdomainTourDetail'
import Africa from './pages/subdomains/africa/Africa'
import Rwanda from './pages/subdomains/africa/rwanda/index'
import Kenya from './pages/subdomains/africa/kenya/index'
import Tanzania from './pages/subdomains/africa/tanzania/index'
import Ghana from './pages/subdomains/africa/ghana/index'
import SouthAfrica from './pages/subdomains/africa/south-africa/index'
import Morocco from './pages/subdomains/africa/morocco/index'
import Uganda from './pages/subdomains/africa/uganda/index'
import Nigeria from './pages/subdomains/africa/nigeria/index'
import Egypt from './pages/subdomains/africa/egypt/index'
import Caribbean from './pages/subdomains/caribbean/Caribbean'
import Europe from './pages/subdomains/europe/Europe'
import Asia from './pages/subdomains/asia/Asia'
import NorthAmerica from './pages/subdomains/north-america/NorthAmerica'
import Canada from './pages/subdomains/north-america/canada/index'
import UnitedStates from './pages/subdomains/north-america/usa/index'
import SouthAmerica from './pages/subdomains/south-america/SouthAmerica'
import CentralAmerica from './pages/subdomains/central-america/CentralAmerica'
import Oceania from './pages/subdomains/oceania/Oceania'
import MiddleEast from './pages/subdomains/middle-east/MiddleEast'
import Jordan from './pages/subdomains/middle-east/jordan'
import CountryPage, { CountryTabPage } from './pages/subdomains/africa/CountryPage'
import { getSubdomainSlug } from './utils/subdomain'

// Dev-only wrapper: renders CountryPage for any discover-xx slug
const GenericCountryDev = () => {
  const { countrySlug } = useParams()
  const location = useLocation()
  const tab = location.pathname.endsWith('/tours') || location.pathname.endsWith('/destinations') ? 'destinations' : location.pathname.endsWith('/accommodations') ? 'accommodations' : location.pathname.endsWith('/venues') ? 'venues' : 'destinations'
  return location.pathname.endsWith('/tours') || location.pathname.endsWith('/destinations') || location.pathname.endsWith('/accommodations') || location.pathname.endsWith('/venues')
    ? <CountryTabPage countrySlug={countrySlug} tab={tab} />
    : <CountryPage countrySlug={countrySlug} />
}

// Africa Regions
import EastAfrica from './pages/Subdomains/africa/regions/EastAfrica'
import WestAfrica from './pages/Subdomains/africa/regions/WestAfrica'
import NorthAfrica from './pages/Subdomains/africa/regions/NorthAfrica'
import CentralAfrica from './pages/Subdomains/africa/regions/CentralAfrica'
import SouthernAfrica from './pages/Subdomains/africa/regions/SouthernAfrica'

// Experiences Sub-pages
import Adventure from './pages/Experiences/Adventure'
import AgroTourism from './pages/Experiences/AgroTourism'
import CulturalTourism from './pages/Experiences/CulturalTourism'
import CityBreaks from './pages/Experiences/CityBreaks'
import ExperienceConferences from './pages/Experiences/Conferences'
import ExperienceExpos from './pages/Experiences/Expos'
import Cruises from './pages/Experiences/Cruises'
import RailTours from './pages/Experiences/RailTours'
import Motorcoach from './pages/Experiences/Motorcoach'
import CorporateTravel from './pages/Experiences/CorporateTravel'
import CustomTravel from './pages/Experiences/CustomTravel'

// Events
import Events from './pages/Events/index'
import EventConferences from './pages/Events/Conferences'
import EventExpos from './pages/Events/Expos'
import Festivals from './pages/Events/Festivals'
import TradeShows from './pages/Events/TradeShows'
import CulturalEvents from './pages/Events/CulturalEvents'
import SportingEvents from './pages/Events/SportingEvents'

// Careers
import Careers from './pages/Careers/index'
import Employment from './pages/Careers/Employment'
import Internships from './pages/Careers/Internships'
import Apprenticeships from './pages/Careers/Apprenticeships'
import Entrepreneurship from './pages/Careers/Entrepreneurship'
import DeveloperNetwork from './pages/Careers/DeveloperNetwork'

// Scroll to top component
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}


const SubdomainTourDetailDev = () => {
  const { slug, countrySlug } = useParams()
  return <SubdomainTourDetail subdomain={slug || countrySlug || 'africa'} />
}

function App() {
  const subdomain = getSubdomainSlug()

  // ── Production subdomain mode ───────────────────────────────────
  // e.g. africa.iforeveryoungtours.com  or  discover-rw.iforeveryoungtours.com
  if (subdomain) {
    return (
      <AuthProvider>
        <DataCacheProvider>
          <SubscribeProvider>
            <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
              <TranslationProvider>
                <ToastContainer position="top-right" autoClose={4000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="light" />
                {/* Subdomains use their own SubdomainNav — NOT the main site Header */}
                <SubdomainRouter subdomain={subdomain} />
              </TranslationProvider>
            </BrowserRouter>
          </SubscribeProvider>
        </DataCacheProvider>
      </AuthProvider>
    )
  }

  return (
      <AuthProvider>
        <DataCacheProvider>
          <SubscribeProvider>
            <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <TranslationProvider>
            <ScrollToTop />
            <ToastContainer
              position="top-right"
              autoClose={4000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />
            <Routes>
              <Route element={<MainLayout />}>
                {/* Home */}
                <Route path="/" element={<Home />} />

                {/* Solutions & Related */}
                <Route path="/solutions" element={<Solutions />} />
                <Route path="/solutions/trade" element={<Trade />} />
                <Route path="/solutions/business-opportunities" element={<BusinessOpportunities />} />
                <Route path="/solutions/investment" element={<Investment />} />
                <Route path="/solutions/manufacturing" element={<Manufacturing />} />
                <Route path="/solutions/careers" element={<CareerOpportunities />} />
                <Route path="/solutions/partnerships" element={<Partnerships />} />

                {/* Tours & Travel */}
                <Route path="/tours" element={<Navigate to="/tours/all" replace />} />
                <Route path="/tour/:tourId" element={<TourDetail />} />
                <Route path="/tours/all" element={<AllTours />} />
                <Route path="/tours/signature-circuits" element={<SignatureCircuits />} />
                <Route path="/tours/by-country" element={<ByCountry />} />
                <Route path="/tours/by-category" element={<ByCategory />} />
                <Route path="/tours/group-travel" element={<GroupTravel />} />
                <Route path="/tours/custom-tours" element={<CustomTours />} />
                <Route path="/tours/corporate-mice" element={<CorporateMICE />} />
                <Route path="/tours/travel-services" element={<TravelServices />} />
                <Route path="/travel" element={<Travel />} />
                <Route path="/create-your-own-tour" element={<CreateYourOwnTour />} />

                {/* Resources */}
                <Route path="/resources" element={<Resources />} />
                <Route path="/resources/travel-guides" element={<TravelGuides />} />
                <Route path="/resources/visa-requirements" element={<VisaRequirements />} />
                <Route path="/resources/health-safety" element={<HealthSafety />} />
                <Route path="/resources/packing-lists" element={<PackingLists />} />
                <Route path="/resources/faqs" element={<FAQs />} />
                <Route path="/resources/affiliate-toolkit" element={<AffiliateToolkit />} />

                {/* About */}
                <Route path="/about" element={<About />} />
                <Route path="/about/company-overview" element={<CompanyOverview />} />
                <Route path="/about/vision-mission" element={<VisionMission />} />
                <Route path="/about/odie-cloud" element={<ODIECLOUDEcosystem />} />
                <Route path="/about/leadership" element={<Leadership />} />
                <Route path="/about/governance" element={<Governance />} />
                <Route path="/about/careers" element={<AboutCareers />} />

                {/* Other Pages */}
                <Route path="/shop" element={<Shop />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/membership" element={<Membership />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/press" element={<Press />} />
                <Route path="/experiences" element={<Experiences />} />
                <Route path="/become-an-advisor" element={<BecomeAnAdvisor />} />
                <Route path="/become-a-partner" element={<BecomeAnAdvisor />} />
                <Route path="/opportunities" element={<Opportunities />} />

                {/* Legal Pages */}
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/disclaimers" element={<Disclaimers />} />

                {/* Experiences Sub-pages */}
                <Route path="/experiences/adventure" element={<Adventure />} />
                <Route path="/experiences/agro" element={<AgroTourism />} />
                <Route path="/experiences/culture" element={<CulturalTourism />} />
                <Route path="/experiences/city-breaks" element={<CityBreaks />} />
                <Route path="/experiences/conferences" element={<ExperienceConferences />} />
                <Route path="/experiences/expos" element={<ExperienceExpos />} />
                <Route path="/experiences/cruises" element={<Cruises />} />
                <Route path="/experiences/rail" element={<RailTours />} />
                <Route path="/experiences/motorcoach" element={<Motorcoach />} />
                <Route path="/experiences/corporate" element={<CorporateTravel />} />
                <Route path="/experiences/custom" element={<CustomTravel />} />

                {/* Events */}
                <Route path="/events" element={<Events />} />
                <Route path="/events/conferences" element={<EventConferences />} />
                <Route path="/events/expos" element={<EventExpos />} />
                <Route path="/events/festivals" element={<Festivals />} />
                <Route path="/events/trade-shows" element={<TradeShows />} />
                <Route path="/events/cultural-events" element={<CulturalEvents />} />
                <Route path="/events/sporting-events" element={<SportingEvents />} />

                {/* Careers */}
                <Route path="/careers" element={<Careers />} />
                <Route path="/careers/employment" element={<Employment />} />
                <Route path="/careers/internships" element={<Internships />} />
                <Route path="/careers/apprenticeships" element={<Apprenticeships />} />
                <Route path="/careers/entrepreneurship" element={<Entrepreneurship />} />
                <Route path="/careers/developer-network" element={<DeveloperNetwork />} />
              </Route>

              {/* Auth Pages — full-screen, no navbar/footer */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Dashboard — no navbar/footer */}
              <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />

              {/* Admin Dashboard & Sub-pages */}
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/tours" element={<TourManagement />} />
              <Route path="/admin/blogs" element={<BlogManagement />} />
              <Route path="/admin/analytics" element={<Navigate to="/admin/dashboard?tab=analytics" replace />} />
              <Route path="/admin/users" element={<Navigate to="/admin/dashboard?tab=users" replace />} />
              <Route path="/admin/bookings" element={<Navigate to="/admin/dashboard?tab=bookings" replace />} />
              <Route path="/admin/settings" element={<Navigate to="/admin/dashboard?tab=settings" replace />} />
              <Route path="/admin/countries" element={<Navigate to="/admin/dashboard?tab=countries" replace />} />
              <Route path="/admin/regions" element={<Navigate to="/admin/dashboard?tab=regions" replace />} />
              <Route path="/admin/store" element={<Navigate to="/admin/dashboard?tab=store" replace />} />
              <Route path="/admin/system-stats" element={<Navigate to="/admin/dashboard" replace />} />

              {/* ── Discover Routes (Continents as main pages) ── */}
              <Route path="/discover/africa" element={<Africa />} />
              <Route path="/discover/caribbean" element={<Caribbean />} />
              <Route path="/discover/europe" element={<Europe />} />
              <Route path="/discover/asia" element={<Asia />} />
              <Route path="/discover/middle-east" element={<MiddleEast />} />
              <Route path="/discover/north-america" element={<NorthAmerica />} />
              <Route path="/discover/south-america" element={<SouthAmerica />} />
              <Route path="/discover/central-america" element={<CentralAmerica />} />
              <Route path="/discover/oceania" element={<Oceania />} />

              {/* ── Subdomain Dev Routes (localhost only) ── */}
              {/* Tour detail within a continent subdomain dev path */}
              <Route path="/subdomains/:slug/tour/:tourId" element={<SubdomainTourDetailDev />} />
              {/* Tour detail within a country subdomain dev path */}
              <Route path="/subdomains/country/:slug/tour/:tourId" element={<SubdomainTourDetailDev />} />
              {/* Continent pages */}
              <Route path="/subdomains/africa" element={<Africa />} />
              <Route path="/subdomains/caribbean" element={<Caribbean />} />
              <Route path="/subdomains/europe" element={<Europe />} />
              <Route path="/subdomains/asia" element={<Asia />} />
              <Route path="/subdomains/north-america" element={<NorthAmerica />} />
              <Route path="/subdomains/south-america" element={<SouthAmerica />} />
              <Route path="/subdomains/central-america" element={<CentralAmerica />} />
              <Route path="/subdomains/oceania" element={<Oceania />} />
              <Route path="/subdomains/middle-east" element={<MiddleEast />} />
              <Route path="/subdomains/middle-east/jordan" element={<Jordan />} />
              {/* African country pages — path mirrors subdomain slug */}
              <Route path="/subdomains/africa/rwanda" element={<Rwanda />} />
              <Route path="/subdomains/africa/kenya" element={<Kenya />} />
              {/* Dedicated country pages */}
              <Route path="/subdomains/country/discover-rw" element={<Rwanda />} />
              <Route path="/subdomains/country/discover-ke" element={<Kenya />} />
              <Route path="/subdomains/country/discover-tz" element={<Tanzania />} />
              <Route path="/subdomains/country/discover-gh" element={<Ghana />} />
              <Route path="/subdomains/country/discover-za" element={<SouthAfrica />} />
              <Route path="/subdomains/country/discover-ma" element={<Morocco />} />
              <Route path="/subdomains/country/discover-ug" element={<Uganda />} />
              <Route path="/subdomains/country/discover-ng" element={<Nigeria />} />
              <Route path="/subdomains/country/discover-eg" element={<Egypt />} />
              <Route path="/subdomains/country/discover-ca" element={<Canada />} />
              <Route path="/subdomains/country/discover-us" element={<UnitedStates />} />
              <Route path="/subdomains/country/discover-jor" element={<Jordan />} />
              {/* Universal fallback for all other discover-xx country slugs (dev only) */}
              <Route path="/subdomains/country/:countrySlug" element={<GenericCountryDev />} />
              <Route path="/subdomains/country/:countrySlug/destinations" element={<GenericCountryDev />} />
              <Route path="/subdomains/country/:countrySlug/tours" element={<GenericCountryDev />} />
              <Route path="/subdomains/country/:countrySlug/accommodations" element={<GenericCountryDev />} />
              <Route path="/subdomains/country/:countrySlug/venues" element={<GenericCountryDev />} />
              <Route path="/subdomains/country/:countrySlug/tour/:tourId" element={<SubdomainTourDetailDev />} />

              {/* Africa Sub-regions */}
              <Route path="/subdomains/africa/east-africa" element={<EastAfrica />} />
              <Route path="/subdomains/africa/west-africa" element={<WestAfrica />} />
              <Route path="/subdomains/africa/north-africa" element={<NorthAfrica />} />
              <Route path="/subdomains/africa/central-africa" element={<CentralAfrica />} />
              <Route path="/subdomains/africa/southern-africa" element={<SouthernAfrica />} />
              <Route path="/africa/east-africa" element={<EastAfrica />} />
              <Route path="/africa/west-africa" element={<WestAfrica />} />
              <Route path="/africa/north-africa" element={<NorthAfrica />} />
              <Route path="/africa/central-africa" element={<CentralAfrica />} />
              <Route path="/africa/southern-africa" element={<SouthernAfrica />} />

            </Routes>
            </TranslationProvider>
          </BrowserRouter>
        </SubscribeProvider>
      </DataCacheProvider>
    </AuthProvider>
  )
}

export default App
