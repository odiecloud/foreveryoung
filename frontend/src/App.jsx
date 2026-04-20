import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { ConvexProvider, ConvexReactClient } from 'convex/react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AuthProvider } from './context/AuthContext'
import { DataCacheProvider } from './context/DataCacheContext'
import { SubscribeProvider } from './context/SubscribeContext'
import MainLayout from './layouts/MainLayout'
import ProtectedRoute from './components/ProtectedRoute'

const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL)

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
import AdminDashboard from './pages/Admin/Dashboard'
import TourManagement from './pages/Admin/TourManagement'
import BlogManagement from './pages/Admin/BlogManagement'
import BookingForm from './components/BookingForm'
import UserDashboard from './pages/UserDashboard'
import Africa from './pages/subdomains/africa/Africa'
import Rwanda from './pages/subdomains/africa/rwanda/index'
import Kenya from './pages/subdomains/africa/kenya/index'

// Scroll to top component
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}


function App() {
  return (
    <ConvexProvider client={convex}>
      <AuthProvider>
        <DataCacheProvider>
          <SubscribeProvider>
            <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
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
                <Route path="/tours" element={<Tours />} />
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
                <Route path="/become-an-advisor" element={<BecomeAnAdvisor />} />
                <Route path="/become-a-partner" element={<BecomeAnAdvisor />} />
                <Route path="/opportunities" element={<Opportunities />} />

                {/* Legal Pages */}
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/disclaimers" element={<Disclaimers />} />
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

              {/* Booking Form */}
              <Route path="/booking/:tourId" element={<ProtectedRoute><BookingForm /></ProtectedRoute>} />

              {/* Subdomain Pages — no navbar, own layout */}
              <Route path="/subdomains/africa" element={<Africa />} />
              <Route path="/subdomains/africa/rwanda" element={<Rwanda />} />
              <Route path="/subdomains/africa/kenya" element={<Kenya />} />
            </Routes>
          </BrowserRouter>
        </SubscribeProvider>
        </DataCacheProvider>
      </AuthProvider>
    </ConvexProvider>
  )
}

export default App
