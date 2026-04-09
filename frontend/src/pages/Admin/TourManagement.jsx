import React, { useState, useRef, useMemo, useCallback, memo } from 'react'
import { useTours, useCreateTour, useCountries, useRegions, useUpdateTour, useUsers, useDeleteTour } from '../../hooks/useConvex'
import { useAuth } from '../../hooks/useAuth'
import LoadingSpinner from '../../components/LoadingSpinner'
import { toast } from 'react-toastify'
import { Plus, Edit2, Trash2, Upload, X } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const inputStyle = {
  width: '100%', padding: '10px 12px', border: '1px solid #e0f2fe',
  borderRadius: '8px', fontSize: '0.9rem', fontFamily: FONT, boxSizing: 'border-box'
}
const labelStyle = {
  display: 'block', marginBottom: '8px', color: '#0c1f32',
  fontWeight: 600, fontSize: '0.9rem', fontFamily: FONT
}

const EMPTY_FORM = {
  // Basic Info
  name: '', slug: '', tourCode: '', description: '', destination: '',
  regionId: '', countryId: '', category: 'adventure_tours',
  durationDays: '', groupSizeMin: '', groupSizeMax: '',
  // Pricing
  price: '', currency: 'USD', depositPercent: '25', 
  paymentPlan: 'full_upfront', commissionStructure: 'advisor', discounts: '',
  // Inclusions & Exclusions
  inclusions: '', transport: '', meals: '', permits: '', experiences: '',
  exclusions: '', flights: '', insurance: '', personalExpenses: '',
  // Itinerary & Daily Details
  itinerary: '', accommodationPerDay: '', activitiesPerDay: '',
  // Media
  imageUrl: '', gallery: '', videos: '',
  // Availability
  startDate: '', endDate: '', seatsRemaining: '',
  // Operational
  tourType: 'group', tourManager: '', emergencyContact: '', riskLevel: 'low',
  // Status & Difficulty
  status: 'active', difficultyLevel: 'moderate', availableDates: '',
  // SEO
  metaTitle: '', metaDescription: '', keywords: ''
}

const CATEGORIES = [
  'adventure_tours', 'cultural_tours', 'city_break_tours', 'agro_tours',
  'cruises_tours', 'sports_tours', 'conference_tours', 'motorcoach_tours', 'rail_tours'
]

const TourManagement = memo(() => {
  const { user: authUser } = useAuth()
  const toursRaw = useTours(undefined) ?? []
  const tours = useMemo(() => toursRaw, [toursRaw])
  
  const allCountriesRaw = useCountries('active') ?? []
  const allCountries = useMemo(() => allCountriesRaw, [allCountriesRaw])
  
  const allRegionsRaw = useRegions('active') ?? []
  const allRegions = useMemo(() => allRegionsRaw, [allRegionsRaw])
  
  const usersRaw = useUsers('super_admin') ?? []
  const users = useMemo(() => usersRaw, [usersRaw])
  const createTour = useCreateTour()
  const updateTour = useUpdateTour()
  const deleteTour = useDeleteTour()

  // Deduplicate
  const regions = Object.values(allRegions.reduce((acc, r) => { if (!acc[r.name]) acc[r.name] = r; return acc }, {}))
  const allCountriesDeduped = Object.values(allCountries.reduce((acc, c) => { if (!acc[c.name]) acc[c.name] = c; return acc }, {}))

  const adminUser = users.find(u => u.email === 'admin@foreveryoung.com') || users[0]
  const createdByUserId = adminUser?._id

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState(null)
  const [formData, setFormData] = useState(EMPTY_FORM)
  const fileInputRef = useRef(null)

  // Countries filtered by selected region
  const filteredCountries = formData.regionId
    ? allCountriesDeduped.filter(c => c.regionId === formData.regionId)
    : allCountriesDeduped

  const set = (field, value) => setFormData(prev => ({ ...prev, [field]: value }))

  const handleRegionChange = (e) => {
    setFormData(prev => ({ ...prev, regionId: e.target.value, countryId: '' }))
  }

  const handleImageFile = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB hard limit
    const CONVEX_LIMIT = 950 * 1024       // target: stay under 950KB in Convex

    if (file.size > MAX_FILE_SIZE) {
      toast.error('Image must be under 5MB.', { position: 'top-right' })
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      const img = new Image()
      img.onload = () => {
        // If already small enough, use as-is
        const rawBase64 = reader.result
        const rawSize = (rawBase64.length * 3) / 4
        if (rawSize <= CONVEX_LIMIT) {
          setImagePreview(rawBase64)
          set('imageUrl', rawBase64)
          toast.success(`Image ready (${Math.round(rawSize / 1024)}KB) ✓`, { position: 'top-right' })
          return
        }

        // Need to compress — use canvas, start at high quality and step down
        const canvas = document.createElement('canvas')
        // Scale down dimensions proportionally if very large
        let w = img.width
        let h = img.height
        const MAX_DIM = 1920
        if (w > MAX_DIM || h > MAX_DIM) {
          const ratio = Math.min(MAX_DIM / w, MAX_DIM / h)
          w = Math.round(w * ratio)
          h = Math.round(h * ratio)
        }
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, w, h)

        // Try quality levels from 0.92 down until under CONVEX_LIMIT
        let quality = 0.92
        let result = canvas.toDataURL('image/jpeg', quality)
        let resultSize = (result.length * 3) / 4

        while (resultSize > CONVEX_LIMIT && quality > 0.5) {
          quality = Math.round((quality - 0.05) * 100) / 100
          result = canvas.toDataURL('image/jpeg', quality)
          resultSize = (result.length * 3) / 4
        }

        if (resultSize > CONVEX_LIMIT) {
          // Last resort: scale dimensions down further
          canvas.width = Math.round(w * 0.7)
          canvas.height = Math.round(h * 0.7)
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
          result = canvas.toDataURL('image/jpeg', 0.85)
          resultSize = (result.length * 3) / 4
        }

        setImagePreview(result)
        set('imageUrl', result)
        const finalKB = Math.round(resultSize / 1024)
        toast.success(`Image optimised to ${finalKB}KB ✓`, { position: 'top-right' })
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  }

  const resetForm = () => {
    setFormData(EMPTY_FORM)
    setImagePreview(null)
    setEditingId(null)
    setShowForm(false)
  }

  const handleDelete = async (tourId, tourName) => {
    if (!window.confirm(`Delete "${tourName}"? This cannot be undone.`)) return
    try {
      await deleteTour({ id: tourId })
      toast.success(`Tour "${tourName}" deleted successfully!`, { position: 'top-right' })
    } catch (err) {
      toast.error('Error deleting tour: ' + err.message, { position: 'top-right' })
    }
  }

  const handleEdit = (tour) => {
    setEditingId(tour._id)
    setFormData({
      name: tour.name || '',
      slug: tour.slug || '',
      tourCode: tour.tourCode || '',
      description: tour.description || '',
      destination: tour.destination || '',
      regionId: tour.regionId || '',
      countryId: tour.countryId || '',
      category: tour.category || 'adventure_tours',
      durationDays: tour.durationDays?.toString() || '',
      groupSizeMin: tour.groupSizeMin?.toString() || '',
      groupSizeMax: tour.groupSizeMax?.toString() || '',
      price: tour.price?.toString() || '',
      currency: tour.currency || 'USD',
      depositPercent: tour.depositPercent?.toString() || '25',
      paymentPlan: tour.paymentPlan || 'full_upfront',
      commissionStructure: tour.commissionStructure || 'advisor',
      discounts: tour.discounts || '',
      inclusions: tour.inclusions || '',
      transport: tour.transport || '',
      meals: tour.meals || '',
      permits: tour.permits || '',
      experiences: tour.experiences || '',
      exclusions: tour.exclusions || '',
      flights: tour.flights || '',
      insurance: tour.insurance || '',
      personalExpenses: tour.personalExpenses || '',
      imageUrl: tour.imageUrl || '',
      gallery: tour.gallery || '',
      videos: tour.videos || '',
      startDate: tour.startDate || '',
      endDate: tour.endDate || '',
      seatsRemaining: tour.seatsRemaining?.toString() || '',
      tourType: tour.tourType || 'group',
      tourManager: tour.tourManager || '',
      emergencyContact: tour.emergencyContact || '',
      riskLevel: tour.riskLevel || 'low',
      status: tour.status || 'active',
      itinerary: tour.itinerary || '',
      accommodationPerDay: tour.accommodationPerDay || '',
      activitiesPerDay: tour.activitiesPerDay || '',
      availableDates: tour.availableDates || '',
      difficultyLevel: tour.difficultyLevel || 'moderate',
      metaTitle: tour.metaTitle || '',
      metaDescription: tour.metaDescription || '',
      keywords: tour.keywords || ''
    })
    setImagePreview(tour.imageUrl && !tour.imageUrl.startsWith('data:') ? tour.imageUrl : null)
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!createdByUserId) { 
      toast.error('Admin user not found.', { position: 'top-right' })
      return 
    }
    if (!formData.name || !formData.slug || !formData.destination || !formData.durationDays || !formData.price) {
      toast.warning('Please fill in all required fields (name, slug, destination, duration, price).', { position: 'top-right' })
      return
    }
    setLoading(true)
    try {
      const imageUrl = formData.imageUrl || undefined
      const selectedCountry = allCountriesDeduped.find(c => c._id === formData.countryId)
      const destinationCountry = selectedCountry?.name || formData.destination

      const tourData = {
        name: formData.name,
        slug: formData.slug,
        tourCode: formData.tourCode || undefined,
        description: formData.description || undefined,
        destination: formData.destination,
        destinationCountry,
        countryId: formData.countryId || undefined,
        regionId: formData.regionId || undefined,
        category: formData.category,
        price: parseFloat(formData.price),
        basePrice: parseFloat(formData.price),
        currency: formData.currency || 'USD',
        depositPercent: parseFloat(formData.depositPercent) || 25,
        paymentPlan: formData.paymentPlan || 'full_upfront',
        commissionStructure: formData.commissionStructure || 'advisor',
        discounts: formData.discounts || undefined,
        duration: `${formData.durationDays} days`,
        durationDays: parseInt(formData.durationDays),
        groupSizeMin: parseInt(formData.groupSizeMin) || 1,
        groupSizeMax: parseInt(formData.groupSizeMax) || 20,
        maxParticipants: parseInt(formData.groupSizeMax) || 20,
        minParticipants: parseInt(formData.groupSizeMin) || 1,
        tourType: formData.tourType,
        imageUrl,
        gallery: formData.gallery || undefined,
        videos: formData.videos || undefined,
        startDate: formData.startDate || undefined,
        endDate: formData.endDate || undefined,
        seatsRemaining: parseInt(formData.seatsRemaining) || undefined,
        status: formData.status,
        featured: false,
        tourManager: formData.tourManager || undefined,
        emergencyContact: formData.emergencyContact || undefined,
        riskLevel: formData.riskLevel || 'low',
        inclusions: formData.inclusions || undefined,
        transport: formData.transport || undefined,
        meals: formData.meals || undefined,
        permits: formData.permits || undefined,
        experiences: formData.experiences || undefined,
        exclusions: formData.exclusions || undefined,
        flights: formData.flights || undefined,
        insurance: formData.insurance || undefined,
        personalExpenses: formData.personalExpenses || undefined,
        itinerary: formData.itinerary || undefined,
        accommodationPerDay: formData.accommodationPerDay || undefined,
        activitiesPerDay: formData.activitiesPerDay || undefined,
        availableDates: formData.availableDates || undefined,
        difficultyLevel: formData.difficultyLevel || 'moderate',
        metaTitle: formData.metaTitle || undefined,
        metaDescription: formData.metaDescription || undefined,
        keywords: formData.keywords || undefined
      }

      if (editingId) {
        await updateTour({ id: editingId, ...tourData })
        toast.success('Tour updated successfully', { position: 'top-right' })
      } else {
        await createTour({ ...tourData, createdBy: createdByUserId })
        toast.success('Tour created successfully', { position: 'top-right' })
      }
      resetForm()
    } catch (err) {
      console.error('Error saving tour:', err)
      toast.error('Error: ' + (err.message || 'Unknown error'), { position: 'top-right' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* HEADER */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT }}>Tour Management</h1>
        <button
          onClick={() => { if (showForm) resetForm(); else setShowForm(true) }}
          style={{ padding: '12px 24px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', fontFamily: FONT }}
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Cancel' : 'Create Tour'}
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <div style={{ background: 'white', padding: '28px', borderRadius: '12px', border: '2px solid rgba(14,165,233,0.15)', marginBottom: '28px', boxShadow: '0 4px 15px rgba(14,165,233,0.08)' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0c1f32', marginBottom: '24px', fontFamily: FONT }}>
            {editingId ? 'Edit Tour' : 'Create New Tour'}
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>

            {/* NAME */}
            <div>
              <label style={labelStyle}>Tour Name *</label>
              <input type="text" required value={formData.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Rwanda Signature Circuit" style={inputStyle} />
            </div>

            {/* SLUG — auto-generate from name */}
            <div>
              <label style={labelStyle}>Slug *</label>
              <input type="text" required value={formData.slug}
                onChange={e => set('slug', e.target.value)}
                onBlur={() => { if (!formData.slug && formData.name) set('slug', formData.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')) }}
                placeholder="rwanda-signature-circuit" style={inputStyle} />
            </div>

            {/* TOUR CODE */}
            <div>
              <label style={labelStyle}>Tour Code</label>
              <input type="text" value={formData.tourCode} onChange={e => set('tourCode', e.target.value)} placeholder="e.g. RWA-SIG-001" style={inputStyle} />
            </div>

            {/* REGION */}
            <div>
              <label style={labelStyle}>Region *</label>
              <select required value={formData.regionId} onChange={handleRegionChange} style={inputStyle}>
                <option value="">Select a region</option>
                {regions.map(r => <option key={r._id} value={r._id}>{r.name}</option>)}
              </select>
            </div>

            {/* COUNTRY — filtered by region */}
            <div>
              <label style={labelStyle}>Country *</label>
              <select required value={formData.countryId} onChange={e => { set('countryId', e.target.value); const c = allCountriesDeduped.find(x => x._id === e.target.value); if (c) set('destination', c.name) }} style={inputStyle}>
                <option value="">{formData.regionId ? 'Select a country' : 'Select region first'}</option>
                {filteredCountries.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>

            {/* DESTINATION (specific place within country) */}
            <div>
              <label style={labelStyle}>Specific Destination</label>
              <input type="text" value={formData.destination} onChange={e => set('destination', e.target.value)} placeholder="e.g. Volcanoes National Park" style={inputStyle} />
            </div>

            {/* CATEGORY */}
            <div>
              <label style={labelStyle}>Category *</label>
              <select required value={formData.category} onChange={e => set('category', e.target.value)} style={inputStyle}>
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat.replace(/_/g, ' ')}</option>)}
              </select>
            </div>

            {/* PRICE */}
            <div>
              <label style={labelStyle}>Price (USD) *</label>
              <input type="number" required value={formData.price} onChange={e => set('price', e.target.value)} placeholder="0.00" step="0.01" min="0" style={inputStyle} />
            </div>

            {/* CURRENCY */}
            <div>
              <label style={labelStyle}>Currency</label>
              <select value={formData.currency} onChange={e => set('currency', e.target.value)} style={inputStyle}>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="RWF">RWF</option>
                <option value="KES">KES</option>
              </select>
            </div>

            {/* DEPOSIT PERCENT */}
            <div>
              <label style={labelStyle}>Deposit % Required</label>
              <input type="number" value={formData.depositPercent} onChange={e => set('depositPercent', e.target.value)} placeholder="25" min="0" max="100" step="1" style={inputStyle} />
            </div>

            {/* PAYMENT PLAN */}
            <div>
              <label style={labelStyle}>Payment Plan</label>
              <select value={formData.paymentPlan} onChange={e => set('paymentPlan', e.target.value)} style={inputStyle}>
                <option value="full_upfront">Full Upfront</option>
                <option value="deposit_60_30">Deposit + 60% + 30%</option>
                <option value="deposit_50_50">Deposit + 50/50</option>
                <option value="installments">Flexible Installments</option>
              </select>
            </div>

            {/* COMMISSION STRUCTURE */}
            <div>
              <label style={labelStyle}>Commission Structure</label>
              <select value={formData.commissionStructure} onChange={e => set('commissionStructure', e.target.value)} style={inputStyle}>
                <option value="advisor">Advisor (Base)</option>
                <option value="senior">Senior (Higher)</option>
                <option value="executive">Executive (Premium)</option>
              </select>
            </div>

            {/* DISCOUNTS */}
            <div>
              <label style={labelStyle}>Discounts & Special Offers</label>
              <textarea value={formData.discounts} onChange={e => set('discounts', e.target.value)} placeholder="e.g., Early booking 10%, Group discount 15%, Repeat customer 5%..." rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* DURATION DAYS */}
            <div>
              <label style={labelStyle}>Duration (days) *</label>
              <input type="number" required value={formData.durationDays} onChange={e => set('durationDays', e.target.value)} placeholder="7" min="1" style={inputStyle} />
            </div>

            {/* START DATE */}
            <div>
              <label style={labelStyle}>Start Date</label>
              <input type="date" value={formData.startDate} onChange={e => set('startDate', e.target.value)} style={inputStyle} />
            </div>

            {/* MAX PARTICIPANTS */}
            <div>
              <label style={labelStyle}>Max Participants</label>
              <input type="number" value={formData.maxParticipants} onChange={e => set('maxParticipants', e.target.value)} placeholder="20" min="1" style={inputStyle} />
            </div>

            {/* MIN PARTICIPANTS */}
            <div>
              <label style={labelStyle}>Min Participants</label>
              <input type="number" value={formData.minParticipants} onChange={e => set('minParticipants', e.target.value)} placeholder="1" min="1" style={inputStyle} />
            </div>

            {/* DIFFICULTY LEVEL */}
            <div>
              <label style={labelStyle}>Difficulty Level</label>
              <select value={formData.difficultyLevel} onChange={e => set('difficultyLevel', e.target.value)} style={inputStyle}>
                <option value="easy">Easy</option>
                <option value="moderate">Moderate</option>
                <option value="challenging">Challenging</option>
                <option value="extreme">Extreme</option>
              </select>
            </div>

            {/* TOUR TYPE */}
            <div>
              <label style={labelStyle}>Tour Type</label>
              <select value={formData.tourType} onChange={e => set('tourType', e.target.value)} style={inputStyle}>
                <option value="group">Group</option>
                <option value="private">Private</option>
                <option value="custom">Custom</option>
              </select>
            </div>

            {/* STATUS */}
            <div>
              <label style={labelStyle}>Status</label>
              <select value={formData.status} onChange={e => set('status', e.target.value)} style={inputStyle}>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            {/* DESCRIPTION — full width */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Description</label>
              <textarea value={formData.description} onChange={e => set('description', e.target.value)} placeholder="Describe the tour experience..." rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* ITINERARY — full width */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Day-by-Day Itinerary</label>
              <textarea value={formData.itinerary} onChange={e => set('itinerary', e.target.value)} placeholder={`Day 1: Arrival and city tour\nDay 2: Visit national park\nDay 3: Cultural experience\n...`} rows={5} style={{ ...inputStyle, resize: 'vertical' }} />
              <p style={{ color: '#587089', fontSize: '0.8rem', fontFamily: FONT, marginTop: '4px' }}>Format as Day 1, Day 2, etc. for clarity</p>
            </div>

            {/* ACTIVITIES & ACCOMMODATIONS SUBSECTION */}
            <div style={{ gridColumn: '1 / -1', background: '#f0f9ff', padding: '16px', borderRadius: '8px', border: '1px solid #bae6fd' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', marginBottom: '12px' }}>Daily Activities & Accommodation</h3>
            </div>

            {/* ACTIVITIES PER DAY */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Activities (Per Day Breakdown)</label>
              <textarea value={formData.activitiesPerDay} onChange={e => set('activitiesPerDay', e.target.value)} placeholder={`Day 1: Guided city tour, Restaurant dinner\nDay 2: Hiking, Wildlife photography\nDay 3: Cultural workshop, Local market visit\n...`} rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
              <p style={{ color: '#587089', fontSize: '0.8rem', fontFamily: FONT, marginTop: '4px' }}>List activities for each day</p>
            </div>

            {/* ACCOMMODATION INFO */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Accommodation Details (Per Day)</label>
              <textarea value={formData.accommodationPerDay} onChange={e => set('accommodationPerDay', e.target.value)} placeholder={`Day 1-2: Kigali Serena Hotel (5-star)\nDay 3-4: Volcanoes National Park Lodge\nDay 5: Return to Kigali\n...`} rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
              <p style={{ color: '#587089', fontSize: '0.8rem', fontFamily: FONT, marginTop: '4px' }}>Specify hotel/lodge and star rating for each day</p>
            </div>

            {/* INCLUSIONS — full width */}
            <div style={{ gridColumn: '1 / -1', background: '#f0f9ff', padding: '16px', borderRadius: '8px', border: '1px solid #bae6fd' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', marginBottom: '12px' }}>Inclusions & Exclusions</h3>
            </div>

            {/* TRANSPORT (INCLUSION) */}
            <div>
              <label style={labelStyle}>Transport Included</label>
              <textarea value={formData.transport} onChange={e => set('transport', e.target.value)} placeholder="e.g., Airport transfers, Inter-city flights, Safari vehicle..." rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* MEALS (INCLUSION) */}
            <div>
              <label style={labelStyle}>Meals Included</label>
              <textarea value={formData.meals} onChange={e => set('meals', e.target.value)} placeholder="e.g., Daily breakfast, 4 dinners, Packed lunches..." rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* PERMITS (INCLUSION) */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Permits & Experiences (Included)</label>
              <textarea value={formData.permits} onChange={e => set('permits', e.target.value)} placeholder="e.g., Gorilla trekking permit, Volcanoes entry fees, Guided cultural tours..." rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* EXPERIENCES (ADDITIONAL) */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Special Experiences & Activities</label>
              <textarea value={formData.experiences} onChange={e => set('experiences', e.target.value)} placeholder="e.g., Market visit, cooking class, traditional dance, sunrise hike..." rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* EXCLUSIONS — full width */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Exclusions (What's NOT included)</label>
              <textarea value={formData.exclusions} onChange={e => set('exclusions', e.target.value)} placeholder="e.g., International flights, Travel insurance, Visa costs, Personal items, Tips & gratuities..." rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* AVAILABLE DATES — full width */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Available Dates or Booking Info</label>
              <textarea value={formData.availableDates} onChange={e => set('availableDates', e.target.value)} placeholder="e.g., Available year-round, departs every Saturday, or specific dates like 2026-05-01 to 2026-05-07..." rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* IMAGE UPLOAD — full width */}
            <div style={{ gridColumn: '1 / -1', background: '#f0f9ff', padding: '16px', borderRadius: '8px', border: '1px solid #bae6fd' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', marginBottom: '12px' }}>SEO & Media</h3>
            </div>

            {/* META TITLE */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>SEO Meta Title</label>
              <input type="text" value={formData.metaTitle} onChange={e => set('metaTitle', e.target.value)} placeholder="e.g., Rwanda Gorilla Trekking Tour | Forever Young Tours" style={inputStyle} />
              <p style={{ color: '#587089', fontSize: '0.8rem', fontFamily: FONT, marginTop: '4px' }}>Keep under 60 characters for best results</p>
            </div>

            {/* META DESCRIPTION */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>SEO Meta Description</label>
              <textarea value={formData.metaDescription} onChange={e => set('metaDescription', e.target.value)} placeholder="Brief description for search engines..." rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
              <p style={{ color: '#587089', fontSize: '0.8rem', fontFamily: FONT, marginTop: '4px' }}>Keep under 160 characters</p>
            </div>

            {/* KEYWORDS */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>SEO Keywords</label>
              <input type="text" value={formData.keywords} onChange={e => set('keywords', e.target.value)} placeholder="e.g., Rwanda tour, gorilla trekking, African safari, eco-tourism" style={inputStyle} />
              <p style={{ color: '#587089', fontSize: '0.8rem', fontFamily: FONT, marginTop: '4px' }}>Comma-separated keywords for SEO</p>
            </div>

            {/* TOUR IMAGE — full width */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Tour Image</label>
              <div
                onClick={() => fileInputRef.current?.click()}
                style={{ border: '2px dashed #bae6fd', borderRadius: '10px', padding: '20px', textAlign: 'center', cursor: 'pointer', background: '#f0f9ff', transition: 'border-color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#0ea5e9'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#bae6fd'}
              >
                {imagePreview ? (
                  <div>
                    <img src={imagePreview} alt="Preview" style={{ maxHeight: '180px', maxWidth: '100%', borderRadius: '8px', marginBottom: '10px', objectFit: 'cover' }} />
                    <p style={{ color: '#0369a1', fontSize: '0.85rem', fontFamily: FONT, fontWeight: 600 }}>Click to change image</p>
                  </div>
                ) : (
                  <div>
                    <Upload style={{ width: '40px', height: '40px', color: '#0ea5e9', margin: '0 auto 8px' }} />
                    <p style={{ color: '#587089', fontSize: '0.9rem', fontFamily: FONT, marginBottom: '4px' }}>Click to upload tour image</p>
                    <p style={{ color: '#94a3b8', fontSize: '0.8rem', fontFamily: FONT }}>PNG, JPG, WEBP up to 5MB — auto-optimised for storage</p>
                  </div>
                )}
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageFile} style={{ display: 'none' }} />
              </div>
              <input
                type="url"
                value={formData.imageUrl && !formData.imageUrl.startsWith('data:') ? formData.imageUrl : ''}
                onChange={e => { set('imageUrl', e.target.value); setImagePreview(e.target.value || null) }}
                placeholder="Or paste an image URL directly"
                style={{ ...inputStyle, marginTop: '10px' }}
              />
            </div>

            {/* BUTTONS */}
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button type="button" onClick={resetForm} style={{ padding: '10px 20px', background: '#e0f2fe', color: '#0369a1', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', fontFamily: FONT }}>
                Cancel
              </button>
              <button type="submit" disabled={loading} style={{ padding: '10px 24px', background: loading ? '#bfdbfe' : 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: 'white', border: 'none', borderRadius: '6px', cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 700, fontSize: '0.9rem', fontFamily: FONT }}>
                {loading ? 'Saving...' : editingId ? 'Update Tour' : 'Create Tour'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TOURS TABLE */}
      <div style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '2px solid rgba(14,165,233,0.15)', boxShadow: '0 4px 15px rgba(14,165,233,0.08)' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0c1f32', marginBottom: '16px', fontFamily: FONT }}>
          All Tours ({tours.length})
        </h2>
        {!tours || tours.length === 0 ? (
          allCountries.length === 0 ? (
            <LoadingSpinner size="md" text="Loading tours..." />
          ) : (
            <p style={{ color: '#587089', textAlign: 'center', padding: '32px', fontFamily: FONT }}>No tours yet. Click "Create Tour" to add one.</p>
          )
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: FONT }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(14,165,233,0.15)' }}>
                  {['Image', 'Tour Name', 'Destination', 'Category', 'Price', 'Start Date', 'Status', 'Actions'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '12px', color: '#587089', fontWeight: 600, fontSize: '0.875rem' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tours.map(tour => (
                  <tr key={tour._id} style={{ borderBottom: '1px solid rgba(14,165,233,0.08)' }}>
                    <td style={{ padding: '10px 12px' }}>
                      {tour.imageUrl ? (
                        <img src={tour.imageUrl} alt={tour.name} style={{ width: '56px', height: '40px', objectFit: 'cover', borderRadius: '6px' }} onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement.innerHTML = '<div style="width: 56px; height: 40px; background: #e0f2fe; border-radius: 6px; display: flex; align-items: center; justify-content: center;"><span style="font-size: 0.65rem; color: #94a3b8;">No img</span></div>' }} />
                      ) : (
                        <div style={{ width: '56px', height: '40px', background: '#e0f2fe', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <span style={{ fontSize: '0.65rem', color: '#94a3b8' }}>No img</span>
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '12px', color: '#0c1f32', fontSize: '0.9rem', fontWeight: 600 }}>{tour.name}</td>
                    <td style={{ padding: '12px', color: '#587089', fontSize: '0.85rem' }}>{tour.destination}</td>
                    <td style={{ padding: '12px', color: '#587089', fontSize: '0.85rem' }}>{tour.category?.replace(/_/g, ' ')}</td>
                    <td style={{ padding: '12px', color: '#0c1f32', fontSize: '0.9rem', fontWeight: 600 }}>${tour.price}</td>
                    <td style={{ padding: '12px', color: '#587089', fontSize: '0.85rem' }}>{tour.startDate || '—'}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ display: 'inline-block', padding: '3px 10px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 600, background: tour.status === 'active' ? '#d1fae5' : tour.status === 'draft' ? '#fef3c7' : '#fee2e2', color: tour.status === 'active' ? '#065f46' : tour.status === 'draft' ? '#92400e' : '#991b1b' }}>
                        {tour.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <button onClick={() => handleEdit(tour)} style={{ padding: '6px 10px', background: '#e0f2fe', color: '#0369a1', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '6px' }}>
                        <Edit2 style={{ width: '14px', height: '14px', display: 'inline-block' }} />
                      </button>
                      <button onClick={() => handleDelete(tour._id, tour.name)} style={{ padding: '6px 10px', background: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        <Trash2 style={{ width: '14px', height: '14px', display: 'inline-block' }} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
})

TourManagement.displayName = 'TourManagement'

export default TourManagement
