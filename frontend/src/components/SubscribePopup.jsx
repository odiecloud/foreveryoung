import React, { useState } from 'react'
import { useSubscribe } from '../context/SubscribeContext'
import { X, MapPin, Clock, DollarSign } from 'lucide-react'
import { useScopedTours } from '../hooks/useConvex'
import { useMutation, useQuery } from 'convex/react'
import { api } from '../../../convex/_generated/api'

const SubscribePopup = () => {
  const { subscription, saveSubscription, showPopup, closePopup } = useSubscribe()
  const tours = useScopedTours('active') ?? []
  const recommendedTourId = useQuery(api.systemSettings.getRecommendedTourId, {})
  const createLead = useMutation(api.subscriptionLeads.create)
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    country: '',
    whatsapp: ''
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  if (!showPopup || subscription) {
    return null
  }

  const countries = [
    'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Argentina', 'Armenia', 'Australia',
    'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium',
    'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil',
    'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cambodia', 'Cameroon', 'Canada',
    'Cape Verde', 'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros',
    'Congo', 'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czech Republic', 'Czechia', 'Denmark',
    'Djibouti', 'Dominica', 'Dominican Republic', 'East Timor', 'Ecuador', 'Egypt', 'El Salvador',
    'Equatorial Guinea', 'Eritrea', 'Estonia', 'Ethiopia', 'Fiji', 'Finland', 'France',
    'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala',
    'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hong Kong', 'Hungary', 'Iceland',
    'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Isle of Man', 'Israel', 'Italy',
    'Ivory Coast', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati',
    'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya',
    'Liechtenstein', 'Lithuania', 'Luxembourg', 'Macao', 'Macedonia', 'Madagascar', 'Malawi',
    'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius',
    'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco',
    'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand',
    'Nicaragua', 'Niger', 'Nigeria', 'North Korea', 'North Macedonia', 'Norway', 'Oman',
    'Pakistan', 'Palau', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru',
    'Philippines', 'Poland', 'Portugal', 'Qatar', 'Rwanda', 'Saint Kitts and Nevis',
    'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino', 'Sao Tome and Principe',
    'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia',
    'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa', 'South Korea', 'South Sudan',
    'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan',
    'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago',
    'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates',
    'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City',
    'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
  ]

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    
    if (!formData.name || formData.name.trim().length < 2) {
      newErrors.name = 'Please enter your name'
    }
    
    if (!formData.country) {
      newErrors.country = 'Please select a country'
    }

    if (!formData.whatsapp || !/^\+[0-9]{10,15}$/.test(formData.whatsapp)) {
      newErrors.whatsapp = 'WhatsApp number must be in international format, e.g. +250...'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (validateForm()) {
      setIsLoading(true)
      try {
        const host = typeof window !== 'undefined' ? window.location.hostname : undefined
        const tourId = recommendedTourId && recommendedTourId !== 'null' ? recommendedTourId : undefined
        await createLead({
          name: formData.name,
          email: formData.email,
          country: formData.country,
          whatsapp: formData.whatsapp,
          host,
          tourId,
        })
        saveSubscription(formData)
        setIsLoading(false)
      } catch (error) {
        setIsLoading(false)
      }
    }
  }

  const recommended = (() => {
    if (recommendedTourId) {
      const t = tours.find(x => x._id === recommendedTourId)
      return t ? [t] : []
    }
    return tours.slice(0, 1)
  })()

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-[9998] animate-fadeIn"
        onClick={closePopup}
      />
      
      {/* Modal Container */}
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none">
        <div 
          className="bg-white rounded-xl shadow-2xl overflow-hidden pointer-events-auto w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-fadeIn"
          style={{
            background: 'white',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.25)'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={closePopup}
            className="absolute top-4 right-4 text-gray-600 hover:bg-gray-100 rounded-full p-2 transition-all duration-200 z-10 bg-white shadow-md"
            aria-label="Close popup"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left Side - Recommended Tour */}
            <div 
              className="p-6 md:p-8"
              style={{
                background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 50%, #0369a1 100%)'
              }}
            >
              <h3 className="text-xl font-black text-white mb-2">Recommended Tour</h3>
              <p className="text-sm text-blue-100 mb-6 font-medium">
                A hand-picked trip curated by our team.
              </p>
              
              {/* Tour Card */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden mb-4">
                <div className="relative">
                  <img 
                    src="/images/africa.jpg" 
                    alt="Uganda Gorilla & Chimpanzee Trek"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h4 className="text-white font-black text-lg mb-2">Uganda Gorilla & Chimpanzee Trek</h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-xs text-white bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                        Bwindi & Kibale National Parks
                      </span>
                      <span className="text-xs text-white bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                        ⏱ 5 days
                      </span>
                      <span className="text-xs text-white bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                        $ 3100
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-blue-100 font-medium">
                Fill in your details to unlock full tour information and pricing — we'll also send you curated updates.
              </p>
            </div>

            {/* Right Side - Form */}
            <div className="p-6 md:p-8 bg-white">
              <h3 className="text-xl font-black text-gray-900 mb-2">Stay Updated</h3>
              <p className="text-sm text-gray-600 mb-6 font-medium">
                Subscribe to unlock tour details.
              </p>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name Input */}
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-500 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                {/* Email Input */}
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-500 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>

                {/* Country Dropdown */}
                <div>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select Your Country</option>
                    {countries.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </select>
                  {errors.country && <p className="text-xs text-red-600 mt-1">{errors.country}</p>}
                </div>

                {/* WhatsApp Input */}
                <div>
                  <input
                    type="tel"
                    name="whatsapp"
                    placeholder="WhatsApp Number (e.g. +250...)"
                    value={formData.whatsapp || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-500 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                {/* Subscribe Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-black text-base rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg"
                >
                  {isLoading ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default SubscribePopup
