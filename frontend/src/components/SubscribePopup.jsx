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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />

      <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl animate-fadeIn border border-white/10">
        <button
          onClick={closePopup}
          className="absolute top-4 right-4 text-slate-500 hover:bg-slate-100 rounded-full p-1.5 transition-all duration-200 z-10"
          aria-label="Close popup"
          title="You'll be asked again on the next page"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Recommended tours */}
          <div
            className="p-6 md:p-7"
            style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 50%, #0369a1 100%)' }}
          >
            <h3 className="text-xl font-black text-white mb-1">Recommended Tour</h3>
            <p className="text-xs text-blue-100 mb-5 font-medium">
              A hand-picked trip curated by our team.
            </p>

            {recommended.length === 0 ? (
              <div className="rounded-2xl bg-white/10 border border-white/20 p-5 text-sm text-blue-50">
                No recommended tours found.
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden border border-white/20 bg-white/10 shadow-[0_18px_60px_rgba(0,0,0,0.25)]">
                <div className="relative h-56 md:h-72">
                  {recommended[0]?.imageUrl ? (
                    <img
                      src={recommended[0].imageUrl}
                      alt={recommended[0].name}
                      className="absolute inset-0 w-full h-full object-cover"
                      onError={(e) => (e.currentTarget.style.display = 'none')}
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-slate-950/10" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="text-white font-black text-lg leading-tight">
                      {recommended[0].name}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2 text-[12px]">
                      {recommended[0].destination ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/15 border border-white/20 px-3 py-1 text-white/90 font-semibold">
                          <MapPin className="w-3.5 h-3.5" />
                          {recommended[0].destination}
                        </span>
                      ) : null}
                      {typeof recommended[0].durationDays === 'number' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/15 border border-white/20 px-3 py-1 text-white/90 font-semibold">
                          <Clock className="w-3.5 h-3.5" />
                          {recommended[0].durationDays} days
                        </span>
                      ) : null}
                      {typeof recommended[0].price === 'number' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/15 border border-white/20 px-3 py-1 text-white/90 font-semibold">
                          <DollarSign className="w-3.5 h-3.5" />
                          {recommended[0].price}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-blue-50/90 text-sm font-medium leading-relaxed">
                    Fill in your details to unlock full tour information and pricing — we’ll also send you curated updates.
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right: Subscribe form */}
          <div className="p-6 md:p-7">
            <h3 className="text-xl font-black text-slate-900 mb-1">Stay Updated</h3>
            <p className="text-sm text-slate-600 mb-5 font-medium">
              Subscribe to unlock tour details.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-200 transition-all"
                />
                {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-200 transition-all"
                />
                {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
              </div>

              <div>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-200 transition-all"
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

              <div>
                <input
                  type="tel"
                  name="whatsapp"
                  placeholder="WhatsApp Number (e.g. +250...)"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-200 transition-all"
                />
                {errors.whatsapp && <p className="text-xs text-red-600 mt-1">{errors.whatsapp}</p>}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-sky-600 text-white font-black text-sm rounded-lg hover:bg-sky-700 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              >
                {isLoading ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscribePopup
