import React, { useState, useRef, useMemo, useCallback, memo } from 'react'
import { useTours, useCreateTour, useCountries, useRegions, useUpdateTour, useUsers, useDeleteTour } from '../../hooks/useConvex'
import { useAuth } from '../../hooks/useAuth'
import { toast } from 'react-toastify'
import { Plus, Edit2, Trash2, Upload, X, Map, DollarSign, CheckCircle, Clock, Globe } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const inputStyle = {
  width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0',
  borderRadius: '10px', fontSize: '0.875rem', fontFamily: FONT,
  boxSizing: 'border-box', outline: 'none', background: 'white', color: '#0f172a'
}
const labelStyle = {
  display: 'block', marginBottom: '6px', color: '#374151',
  fontWeight: 700, fontSize: '0.78rem', fontFamily: FONT,
  textTransform: 'uppercase', letterSpacing: '0.04em'
}

const safeJsonParse = (value, fallback) => {
  if (!value || typeof value !== 'string') return fallback
  try {
    const parsed = JSON.parse(value)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

const TOUR_STATUS = {
  active:   { bg:'#dcfce7', color:'#16a34a', dot:'#22c55e' },
  draft:    { bg:'#fef3c7', color:'#d97706', dot:'#f59e0b' },
  inactive: { bg:'#fee2e2', color:'#dc2626', dot:'#ef4444' },
}

const EMPTY_FORM = {
  // Basic Info
  name: '', slug: '', tourCode: '', description: '', destination: '',
  shortDescription: '', longDescription: '',
  heroEyebrow: '', heroTitle: '', heroDescription: '', itinerarySubtitle: '',
  travelStyle: '', bestFor: '', inclusionsSummary: '', supportLevel: '', bookingType: '',
  regionId: '', countryId: '', category: 'adventure_tours',
  durationDays: '', durationNights: '', startDay: '', endDay: '', groupSizeMin: '', groupSizeMax: '',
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
  metaTitle: '', metaDescription: '', keywords: '',

  // Structured JSON payloads
  tourFeaturesJson: '',
  tourHighlightsJson: '',
  itineraryDaysJson: '',
  pricingTiersJson: '',
  requirementsJson: '',
  benefitsJson: '',
  tourImagesJson: '',
  reviewsJson: '',
  // Participant limits
  maxParticipants: '', minParticipants: ''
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

  // Deduplicate with memoization to prevent infinite loops
  const regions = useMemo(() => 
    Object.values(allRegions.reduce((acc, r) => { if (!acc[r.name]) acc[r.name] = r; return acc }, {})),
    [allRegions]
  )
  const allCountriesDeduped = useMemo(() => 
    Object.values(allCountries.reduce((acc, c) => { if (!acc[c.name]) acc[c.name] = c; return acc }, {})),
    [allCountries]
  )

  const adminUser = useMemo(() => 
    users.find(u => u.email === 'admin@foreveryoung.com') || users[0],
    [users]
  )
  const createdByUserId = adminUser?._id

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState(null)
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [cachedTours, setCachedTours] = useState([])
  const fileInputRef = useRef(null)

  // Filter countries by selected region (calculate after formData is declared)
  const selectedRegion = useMemo(() => 
    regions.find(r => r._id === formData.regionId),
    [regions, formData.regionId]
  )
  const filteredCountries = useMemo(() => {
    return selectedRegion 
      ? allCountriesDeduped.filter(c => c.regionId === selectedRegion._id)
      : allCountriesDeduped
  }, [selectedRegion, allCountriesDeduped])

  // Update cached tours when tours data changes
  React.useEffect(() => {
    setCachedTours(tours)
  }, [tours])

  // Close modal on ESC
  React.useEffect(() => {
    if (!showForm) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') resetForm()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [showForm])

  // Use cached tours if available, otherwise show loading state
  const displayTours = cachedTours.length > 0 ? cachedTours : tours
  const isLoadingTours = toursRaw === undefined || (toursRaw.length === 0 && cachedTours.length === 0 && allCountries.length > 0)

  const set = (field, value) => setFormData(prev => ({ ...prev, [field]: value }))

  const handleRegionChange = (e) => {
    setFormData(prev => ({ ...prev, regionId: e.target.value, countryId: '' }))
  }

  // Compress image and store only the raw base64 (no data URI prefix)
  // Maintain quality between 600-900KB while staying safe under Convex 1MiB doc limit
  const compressImage = (file) => new Promise((resolve) => {
    const TARGET_CHARS = 800 * 1024 // 800K chars ≈ 600KB raw bytes — good quality range
    const MIN_CHARS = 600 * 1024 // 600K chars minimum
    const reader = new FileReader()
    reader.onloadend = () => {
      const img = new Image()
      img.onload = () => {
        const compress = (w, h, q) => {
          const canvas = document.createElement('canvas')
          canvas.width = w
          canvas.height = h
          canvas.getContext('2d').drawImage(img, 0, 0, w, h)
          return canvas.toDataURL('image/jpeg', q)
        }

        // Start at 1200px max dimension for better quality
        const MAX_DIM = 1200
        let w = img.width, h = img.height
        if (w > MAX_DIM || h > MAX_DIM) {
          const r = Math.min(MAX_DIM / w, MAX_DIM / h)
          w = Math.round(w * r); h = Math.round(h * r)
        }

        // Start at higher quality
        let quality = 0.88
        let dataUrl = compress(w, h, quality)
        let b64 = dataUrl.split(',')[1]

        // Reduce quality gradually (less aggressive: 0.03 steps instead of 0.05)
        while (b64.length > TARGET_CHARS && quality > 0.25) {
          quality = Math.round((quality - 0.03) * 100) / 100
          dataUrl = compress(w, h, quality)
          b64 = dataUrl.split(',')[1]
        }

        // If still too large, shrink dimensions to 75% instead of 60%
        if (b64.length > TARGET_CHARS && quality <= 0.25) {
          w = Math.round(w * 0.75); h = Math.round(h * 0.75)
          dataUrl = compress(w, h, 0.75)
          b64 = dataUrl.split(',')[1]
        }

        resolve({ dataUrl, b64, kb: Math.round(b64.length * 0.75 / 1024) })
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })

  const handleImageFile = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    try {
      const { dataUrl, b64, kb } = await compressImage(file)
      setImagePreview(dataUrl)          // full data URI for <img> preview
      set('imageUrl', b64)              // raw base64 only — no prefix — stored in Convex
      // Clear file input to allow re-selecting the same file if needed
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
      console.log(`Image processed: ${kb}KB`)
      toast.success(`Image compressed to ~${kb}KB ✓`, { position: 'top-right' })
    } catch (err) {
      console.error('Image processing error:', err)
      toast.error('Failed to process image', { position: 'top-right' })
    }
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
      shortDescription: tour.shortDescription || '',
      longDescription: tour.longDescription || '',
      heroEyebrow: tour.heroEyebrow || '',
      heroTitle: tour.heroTitle || '',
      heroDescription: tour.heroDescription || '',
      itinerarySubtitle: tour.itinerarySubtitle || '',
      destination: tour.destination || '',
      travelStyle: tour.travelStyle || '',
      bestFor: tour.bestFor || '',
      inclusionsSummary: tour.inclusionsSummary || '',
      supportLevel: tour.supportLevel || '',
      bookingType: tour.bookingType || '',
      regionId: tour.regionId || '',
      countryId: tour.countryId || '',
      category: tour.category || 'adventure_tours',
      durationDays: tour.durationDays?.toString() || '',
      durationNights: tour.durationNights?.toString() || '',
      startDay: tour.startDay || '',
      endDay: tour.endDay || '',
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
      keywords: tour.keywords || '',
      tourFeaturesJson: tour.tourFeaturesJson || '',
      tourHighlightsJson: tour.tourHighlightsJson || '',
      itineraryDaysJson: tour.itineraryDaysJson || '',
      pricingTiersJson: tour.pricingTiersJson || '',
      requirementsJson: tour.requirementsJson || '',
      benefitsJson: tour.benefitsJson || '',
      tourImagesJson: tour.tourImagesJson || '',
      reviewsJson: tour.reviewsJson || '',
      maxParticipants: (tour.maxParticipants || tour.groupSizeMax)?.toString() || '',
      minParticipants: (tour.minParticipants || tour.groupSizeMin)?.toString() || ''
    })
    // Store old image to detect if it changed
    setImagePreview(tour.imageUrl ? (tour.imageUrl.startsWith('data:') ? tour.imageUrl : `data:image/jpeg;base64,${tour.imageUrl}`) : null)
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
      // imageUrl is raw base64 (no prefix) if uploaded, or a URL if pasted
      const imageForStorage = imageUrl
      const selectedCountry = allCountriesDeduped.find(c => c._id === formData.countryId)
      const destinationCountry = selectedCountry?.name || formData.destination

      const tourData = {
        name: formData.name,
        slug: formData.slug,
        tourCode: formData.tourCode || undefined,
        description: formData.description || undefined,
        shortDescription: formData.shortDescription || undefined,
        longDescription: formData.longDescription || undefined,
        heroEyebrow: formData.heroEyebrow || undefined,
        heroTitle: formData.heroTitle || undefined,
        heroDescription: formData.heroDescription || undefined,
        itinerarySubtitle: formData.itinerarySubtitle || undefined,
        destination: formData.destination,
        destinationCountry,
        travelStyle: formData.travelStyle || undefined,
        bestFor: formData.bestFor || undefined,
        inclusionsSummary: formData.inclusionsSummary || undefined,
        supportLevel: formData.supportLevel || undefined,
        bookingType: formData.bookingType || undefined,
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
        durationNights: formData.durationNights ? parseInt(formData.durationNights) : undefined,
        startDay: formData.startDay || undefined,
        endDay: formData.endDay || undefined,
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
        keywords: formData.keywords || undefined,

        tourFeaturesJson: formData.tourFeaturesJson || undefined,
        tourHighlightsJson: formData.tourHighlightsJson || undefined,
        itineraryDaysJson: formData.itineraryDaysJson || undefined,
        pricingTiersJson: formData.pricingTiersJson || undefined,
        requirementsJson: formData.requirementsJson || undefined,
        benefitsJson: formData.benefitsJson || undefined,
        tourImagesJson: formData.tourImagesJson || undefined,
        reviewsJson: formData.reviewsJson || undefined,
      }

      if (editingId) {
        console.log('Updating tour with image:', { imageUrl: imageUrl ? `${imageUrl.substring(0, 50)}...` : 'no image' })
        await updateTour({ id: editingId, ...tourData })
        toast.success('Tour updated successfully', { position: 'top-right' })
        // Cache will update automatically when Convex data changes
        setImagePreview(null) // Clear image preview to avoid confusion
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

  const tStats = useMemo(() => ({
    total:    displayTours.length,
    active:   displayTours.filter(t=>t.status==='active').length,
    draft:    displayTours.filter(t=>t.status==='draft').length,
    revenue:  displayTours.filter(t=>t.status==='active').reduce((s,t)=>s+(t.price||0),0),
  }), [displayTours])

  return (
    <div style={{ fontFamily: FONT }}>

      {/* HERO */}
      <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#0ea5e9 100%)', borderRadius:'20px', padding:'28px 32px', marginBottom:'24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'160px', height:'160px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
        <div style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'16px' }}>
          <div>
            <div style={{ fontSize:'0.7rem', fontWeight:700, color:'rgba(255,255,255,0.45)', letterSpacing:'0.12em', marginBottom:'6px' }}>TOURS</div>
            <h1 style={{ fontSize:'1.75rem', fontWeight:900, color:'white', letterSpacing:'-0.02em', marginBottom:'4px' }}>Tour Management</h1>
            <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.875rem' }}>{tStats.total} tour{tStats.total!==1?'s':''} · {tStats.active} active</p>
          </div>
          <button onClick={()=>{ if (showForm) resetForm(); else setShowForm(true) }}
            style={{ padding:'11px 22px', background: showForm?'rgba(255,255,255,0.15)':'white', color: showForm?'white':'#0f172a', border:'none', borderRadius:'12px', cursor:'pointer', fontWeight:700, display:'flex', alignItems:'center', gap:'8px', fontSize:'0.875rem', fontFamily:FONT, flexShrink:0 }}>
            {showForm ? <><X size={15}/> Cancel</> : <><Plus size={15}/> New Tour</>}
          </button>
        </div>
      </div>

      {/* STAT CARDS */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))', gap:'12px', marginBottom:'20px' }}>
        {[
          { label:'Total Tours',  value: tStats.total,          icon: Map,          grad:'linear-gradient(135deg,#0ea5e9,#0369a1)' },
          { label:'Active',       value: tStats.active,         icon: CheckCircle,  grad:'linear-gradient(135deg,#22c55e,#16a34a)' },
          { label:'Drafts',       value: tStats.draft,          icon: Clock,        grad:'linear-gradient(135deg,#f59e0b,#d97706)' },
          { label:'Destinations', value: [...new Set(displayTours.map(t=>t.destination).filter(Boolean))].length, icon: Globe, grad:'linear-gradient(135deg,#6366f1,#4338ca)' },
        ].map(c=>{ const Icon=c.icon; return (
          <div key={c.label} style={{ background:'white', borderRadius:'14px', padding:'18px', border:'1px solid #e2e8f0', transition:'all 0.2s' }}
            onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 8px 20px rgba(0,0,0,0.08)'}}
            onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none'}}>
            <div style={{ width:'36px',height:'36px',borderRadius:'10px',background:c.grad,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'10px',boxShadow:'0 4px 8px rgba(0,0,0,0.15)'}}><Icon size={16} style={{color:'white'}}/></div>
            <div style={{ fontSize:'1.6rem', fontWeight:900, color:'#0f172a', lineHeight:1, marginBottom:'3px' }}>{c.value}</div>
            <div style={{ fontSize:'0.73rem', color:'#64748b', fontWeight:600 }}>{c.label}</div>
          </div>
        )})}
      </div>

      {/* MODAL FORM */}
      {showForm && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: 'rgba(2, 6, 23, 0.55)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px'
          }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) resetForm()
          }}
        >
          <div
            style={{
              width: 'min(1100px, 100%)',
              maxHeight: '92vh',
              background: 'white',
              borderRadius: '18px',
              border: '1px solid rgba(226, 232, 240, 0.9)',
              boxShadow: '0 30px 80px rgba(0,0,0,0.25)',
              overflow: 'hidden'
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div style={{
              background: 'linear-gradient(135deg,#f8fafc,#f1f5f9)',
              padding: '18px 22px',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px'
            }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#64748b', letterSpacing: '0.12em' }}>{editingId ? 'EDIT TOUR' : 'NEW TOUR'}</div>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0f172a', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {editingId ? formData.name || 'Edit Tour' : 'Create New Tour'}
                </h2>
              </div>
              <button
                type="button"
                onClick={resetForm}
                aria-label="Close"
                style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#fee2e2', color: '#dc2626', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ padding: '22px', overflowY: 'auto', maxHeight: 'calc(92vh - 72px)' }}>
              <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>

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

            {/* HERO EYEBROW */}
            <div>
              <label style={labelStyle}>Hero Eyebrow</label>
              <input type="text" value={formData.heroEyebrow} onChange={e => set('heroEyebrow', e.target.value)} placeholder="e.g. Rwanda Premium Signature Circuit" style={inputStyle} />
            </div>

            {/* HERO TITLE */}
            <div>
              <label style={labelStyle}>Hero Title</label>
              <input type="text" value={formData.heroTitle} onChange={e => set('heroTitle', e.target.value)} placeholder="e.g. Rwanda in 7 Days — Signature Circuit (Premium)" style={inputStyle} />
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

            {/* TRAVEL STYLE */}
            <div>
              <label style={labelStyle}>Travel Style</label>
              <input type="text" value={formData.travelStyle} onChange={e => set('travelStyle', e.target.value)} placeholder="e.g. Premium Guided Circuit" style={inputStyle} />
            </div>

            {/* BEST FOR */}
            <div>
              <label style={labelStyle}>Best For</label>
              <input type="text" value={formData.bestFor} onChange={e => set('bestFor', e.target.value)} placeholder="e.g. Adventure, Wildlife, Culture" style={inputStyle} />
            </div>

            {/* INCLUSIONS SUMMARY */}
            <div>
              <label style={labelStyle}>Inclusions Summary</label>
              <input type="text" value={formData.inclusionsSummary} onChange={e => set('inclusionsSummary', e.target.value)} placeholder="e.g. Permits, Lodging, Transport" style={inputStyle} />
            </div>

            {/* SUPPORT LEVEL */}
            <div>
              <label style={labelStyle}>Support Level</label>
              <input type="text" value={formData.supportLevel} onChange={e => set('supportLevel', e.target.value)} placeholder="e.g. 24/7 FYT Operations" style={inputStyle} />
            </div>

            {/* BOOKING TYPE */}
            <div>
              <label style={labelStyle}>Booking Type</label>
              <input type="text" value={formData.bookingType} onChange={e => set('bookingType', e.target.value)} placeholder="e.g. Scheduled or Private" style={inputStyle} />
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

            {/* DURATION NIGHTS */}
            <div>
              <label style={labelStyle}>Duration (nights)</label>
              <input type="number" value={formData.durationNights} onChange={e => set('durationNights', e.target.value)} placeholder="8" min="0" style={inputStyle} />
            </div>

            {/* START DAY */}
            <div>
              <label style={labelStyle}>Start Day</label>
              <input type="text" value={formData.startDay} onChange={e => set('startDay', e.target.value)} placeholder="e.g. Sunday" style={inputStyle} />
            </div>

            {/* END DAY */}
            <div>
              <label style={labelStyle}>End Day</label>
              <input type="text" value={formData.endDay} onChange={e => set('endDay', e.target.value)} placeholder="e.g. Sunday" style={inputStyle} />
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

            {/* SHORT DESCRIPTION — full width */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Short Description</label>
              <textarea value={formData.shortDescription} onChange={e => set('shortDescription', e.target.value)} placeholder="Brief summary (1–3 sentences)" rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* LONG DESCRIPTION — full width */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Long Description</label>
              <textarea value={formData.longDescription} onChange={e => set('longDescription', e.target.value)} placeholder="Detailed tour overview" rows={5} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* HERO DESCRIPTION — full width */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Hero Description</label>
              <textarea value={formData.heroDescription} onChange={e => set('heroDescription', e.target.value)} placeholder="Hero section description" rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* ITINERARY SUBTITLE */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Itinerary Section Subtitle</label>
              <input type="text" value={formData.itinerarySubtitle} onChange={e => set('itinerarySubtitle', e.target.value)} placeholder="e.g. Structured for comfort, expert-led days of wildlife immersion" style={inputStyle} />
            </div>

            {/* ITINERARY — full width */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Day-by-Day Itinerary</label>
              <textarea value={formData.itinerary} onChange={e => set('itinerary', e.target.value)} placeholder={`Day 1: Arrival and city tour\nDay 2: Visit national park\nDay 3: Cultural experience\n...`} rows={5} style={{ ...inputStyle, resize: 'vertical' }} />
              <p style={{ color: '#587089', fontSize: '0.8rem', fontFamily: FONT, marginTop: '4px' }}>Format as Day 1, Day 2, etc. for clarity</p>
            </div>

            {/* STRUCTURED JSON — full width */}
            <div style={{ gridColumn: '1 / -1', background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>Structured Tour Data (JSON)</h3>
              <p style={{ color: '#64748b', fontSize: '0.82rem', margin: 0 }}>Paste JSON arrays/objects for advanced content (features, highlights, itinerary days, pricing tiers, requirements, benefits, images).</p>
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Tour Features</label>
              {(() => {
                const features = safeJsonParse(formData.tourFeaturesJson, [])
                const list = Array.isArray(features) ? features : []
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {list.length === 0 && (
                      <div style={{ padding: '12px', borderRadius: '10px', border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '0.85rem' }}>No features yet. Add your first feature.</div>
                    )}
                    {list.map((v, idx) => (
                      <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '10px', alignItems: 'center' }}>
                        <input type="text" value={v ?? ''} onChange={e => {
                          const next = [...list]
                          next[idx] = e.target.value
                          set('tourFeaturesJson', JSON.stringify(next))
                        }} placeholder="e.g. Gorilla Trekking" style={inputStyle} />
                        <button type="button" onClick={() => {
                          const next = list.filter((_, i) => i !== idx)
                          set('tourFeaturesJson', JSON.stringify(next))
                        }} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontWeight: 700, color: '#dc2626', fontFamily: FONT }}>Remove</button>
                      </div>
                    ))}
                    <button type="button" onClick={() => set('tourFeaturesJson', JSON.stringify([...list, '']))} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: 'linear-gradient(135deg,#f8fafc,#f1f5f9)', cursor: 'pointer', fontWeight: 800, color: '#0f172a', fontFamily: FONT, width: 'fit-content' }}>+ Add feature</button>
                  </div>
                )
              })()}
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Tour Highlights</label>
              {(() => {
                const highlights = safeJsonParse(formData.tourHighlightsJson, [])
                const list = Array.isArray(highlights) ? highlights : []
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {list.length === 0 && (
                      <div style={{ padding: '12px', borderRadius: '10px', border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '0.85rem' }}>No highlights yet. Add a highlight block.</div>
                    )}
                    {list.map((h, idx) => (
                      <div key={idx} style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '12px', display: 'grid', gridTemplateColumns: '1fr 1fr 160px', gap: '12px' }}>
                        <div style={{ gridColumn: '1 / -1' }}>
                          <input type="text" value={h?.title ?? ''} onChange={e => {
                            const next = [...list]
                            next[idx] = { ...(h || {}), title: e.target.value }
                            set('tourHighlightsJson', JSON.stringify(next))
                          }} placeholder="Highlight title" style={inputStyle} />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                          <textarea value={h?.description ?? ''} onChange={e => {
                            const next = [...list]
                            next[idx] = { ...(h || {}), description: e.target.value }
                            set('tourHighlightsJson', JSON.stringify(next))
                          }} placeholder="Highlight description" rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
                        </div>
                        <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: '1fr auto', gap: '10px', alignItems: 'center' }}>
                          <input type="text" value={h?.icon ?? ''} onChange={e => {
                            const next = [...list]
                            next[idx] = { ...(h || {}), icon: e.target.value }
                            set('tourHighlightsJson', JSON.stringify(next))
                          }} placeholder="Icon (e.g. Safari)" style={inputStyle} />
                          <button type="button" onClick={() => {
                            const next = list.filter((_, i) => i !== idx)
                            set('tourHighlightsJson', JSON.stringify(next))
                          }} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontWeight: 700, color: '#dc2626', fontFamily: FONT }}>Remove</button>
                        </div>
                      </div>
                    ))}
                    <button type="button" onClick={() => set('tourHighlightsJson', JSON.stringify([...list, { title: '', description: '', icon: '' }]))} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: 'linear-gradient(135deg,#f8fafc,#f1f5f9)', cursor: 'pointer', fontWeight: 800, color: '#0f172a', fontFamily: FONT, width: 'fit-content' }}>+ Add highlight</button>
                  </div>
                )
              })()}
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Itinerary Days</label>
              {(() => {
                const days = safeJsonParse(formData.itineraryDaysJson, [])
                const list = Array.isArray(days) ? days : []
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {list.length === 0 && (
                      <div style={{ padding: '12px', borderRadius: '10px', border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '0.85rem' }}>No itinerary days yet. Add Day 0 / Day 1 blocks.</div>
                    )}
                    {list.map((d, idx) => (
                      <div key={idx} style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '12px', display: 'grid', gridTemplateColumns: '120px 160px 1fr', gap: '10px' }}>
                        <input type="number" value={d?.day_number ?? ''} onChange={e => {
                          const next = [...list]
                          next[idx] = { ...(d || {}), day_number: e.target.value === '' ? '' : Number(e.target.value) }
                          set('itineraryDaysJson', JSON.stringify(next))
                        }} placeholder="Day" style={inputStyle} />
                        <input type="text" value={d?.day_of_week ?? ''} onChange={e => {
                          const next = [...list]
                          next[idx] = { ...(d || {}), day_of_week: e.target.value }
                          set('itineraryDaysJson', JSON.stringify(next))
                        }} placeholder="Day of week" style={inputStyle} />
                        <input type="text" value={d?.day_label ?? ''} onChange={e => {
                          const next = [...list]
                          next[idx] = { ...(d || {}), day_label: e.target.value }
                          set('itineraryDaysJson', JSON.stringify(next))
                        }} placeholder="Label (e.g. Arrival Intake)" style={inputStyle} />

                        <div style={{ gridColumn: '1 / -1' }}>
                          <input type="text" value={d?.day_title ?? ''} onChange={e => {
                            const next = [...list]
                            next[idx] = { ...(d || {}), day_title: e.target.value }
                            set('itineraryDaysJson', JSON.stringify(next))
                          }} placeholder="Title" style={inputStyle} />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                          <input type="text" value={d?.day_subtitle ?? ''} onChange={e => {
                            const next = [...list]
                            next[idx] = { ...(d || {}), day_subtitle: e.target.value }
                            set('itineraryDaysJson', JSON.stringify(next))
                          }} placeholder="Subtitle" style={inputStyle} />
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                          <textarea value={d?.day_description ?? ''} onChange={e => {
                            const next = [...list]
                            next[idx] = { ...(d || {}), day_description: e.target.value }
                            set('itineraryDaysJson', JSON.stringify(next))
                          }} placeholder="Description" rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
                        </div>
                        <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                          <input type="text" value={d?.day_timing ?? ''} onChange={e => {
                            const next = [...list]
                            next[idx] = { ...(d || {}), day_timing: e.target.value }
                            set('itineraryDaysJson', JSON.stringify(next))
                          }} placeholder="Timing" style={inputStyle} />
                          <input type="text" value={d?.day_image ?? ''} onChange={e => {
                            const next = [...list]
                            next[idx] = { ...(d || {}), day_image: e.target.value }
                            set('itineraryDaysJson', JSON.stringify(next))
                          }} placeholder="Image filename / URL" style={inputStyle} />
                        </div>
                        <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: '1fr auto', gap: '10px', alignItems: 'center' }}>
                          <input type="text" value={d?.day_addon ?? ''} onChange={e => {
                            const next = [...list]
                            next[idx] = { ...(d || {}), day_addon: e.target.value }
                            set('itineraryDaysJson', JSON.stringify(next))
                          }} placeholder="Optional add-on" style={inputStyle} />
                          <button type="button" onClick={() => {
                            const next = list.filter((_, i) => i !== idx)
                            set('itineraryDaysJson', JSON.stringify(next))
                          }} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontWeight: 700, color: '#dc2626', fontFamily: FONT }}>Remove</button>
                        </div>
                      </div>
                    ))}
                    <button type="button" onClick={() => {
                      const nextDayNumber = list.length
                      set('itineraryDaysJson', JSON.stringify([...list, { day_number: nextDayNumber, day_of_week: '', day_label: '', day_title: '', day_subtitle: '', day_description: '', day_timing: '', day_addon: '', day_image: '' }]))
                    }} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: 'linear-gradient(135deg,#f8fafc,#f1f5f9)', cursor: 'pointer', fontWeight: 800, color: '#0f172a', fontFamily: FONT, width: 'fit-content' }}>+ Add itinerary day</button>
                  </div>
                )
              })()}
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Pricing Tiers</label>
              {(() => {
                const tiers = safeJsonParse(formData.pricingTiersJson, [])
                const list = Array.isArray(tiers) ? tiers : []
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {list.length === 0 && (
                      <div style={{ padding: '12px', borderRadius: '10px', border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '0.85rem' }}>No pricing tiers yet. Add a tier.</div>
                    )}
                    {list.map((t, idx) => {
                      const tFeatures = Array.isArray(t?.features) ? t.features : []
                      return (
                      <div key={idx} style={{ background: 'white', borderRadius: '12px', border: `2px solid ${t?.is_highlighted ? '#0ea5e9' : '#e2e8f0'}`, padding: '14px', display: 'grid', gridTemplateColumns: '1fr 160px 160px', gap: '10px' }}>
                        <input type="text" value={t?.tier_name ?? ''} onChange={e => { const next = [...list]; next[idx] = { ...(t || {}), tier_name: e.target.value }; set('pricingTiersJson', JSON.stringify(next)) }} placeholder="Tier name" style={inputStyle} />
                        <input type="number" value={t?.group_size ?? ''} onChange={e => { const next = [...list]; next[idx] = { ...(t || {}), group_size: e.target.value === '' ? '' : Number(e.target.value) }; set('pricingTiersJson', JSON.stringify(next)) }} placeholder="Group size" style={inputStyle} />
                        <input type="number" value={t?.price_per_person ?? ''} onChange={e => { const next = [...list]; next[idx] = { ...(t || {}), price_per_person: e.target.value === '' ? '' : Number(e.target.value) }; set('pricingTiersJson', JSON.stringify(next)) }} placeholder="Price/person" style={inputStyle} />
                        <div style={{ gridColumn: '1 / -1' }}>
                          <textarea value={t?.tier_description ?? ''} onChange={e => { const next = [...list]; next[idx] = { ...(t || {}), tier_description: e.target.value }; set('pricingTiersJson', JSON.stringify(next)) }} placeholder="Tier description" rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
                        </div>
                        <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '10px', alignItems: 'center' }}>
                          <input type="text" value={t?.currency ?? formData.currency ?? 'USD'} onChange={e => { const next = [...list]; next[idx] = { ...(t || {}), currency: e.target.value }; set('pricingTiersJson', JSON.stringify(next)) }} placeholder="Currency" style={inputStyle} />
                          <input type="number" value={t?.single_supplement ?? ''} onChange={e => { const next = [...list]; next[idx] = { ...(t || {}), single_supplement: e.target.value === '' ? '' : Number(e.target.value) }; set('pricingTiersJson', JSON.stringify(next)) }} placeholder="Single supplement" style={inputStyle} />
                          <button type="button" onClick={() => { const next = list.filter((_, i) => i !== idx); set('pricingTiersJson', JSON.stringify(next)) }} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontWeight: 700, color: '#dc2626', fontFamily: FONT }}>Remove</button>
                        </div>
                        <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <input type="checkbox" id={`hl_${idx}`} checked={!!t?.is_highlighted} onChange={e => { const next = [...list]; next[idx] = { ...(t || {}), is_highlighted: e.target.checked }; set('pricingTiersJson', JSON.stringify(next)) }} style={{ width: '16px', height: '16px', cursor: 'pointer' }} />
                          <label htmlFor={`hl_${idx}`} style={{ fontSize: '0.8rem', fontWeight: 600, color: '#374151', cursor: 'pointer', fontFamily: FONT }}>Mark as "Most Popular"</label>
                        </div>
                        <div style={{ gridColumn: '1 / -1' }}>
                          <label style={{ ...labelStyle, marginBottom: '8px' }}>Features / Bullet Points</label>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            {tFeatures.map((f, fi) => (
                              <div key={fi} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '6px' }}>
                                <input type="text" value={typeof f === 'string' ? f : (f?.text || '')} onChange={e => { const nf = [...tFeatures]; nf[fi] = e.target.value; const next = [...list]; next[idx] = { ...(t || {}), features: nf }; set('pricingTiersJson', JSON.stringify(next)) }} placeholder={`Feature ${fi + 1}`} style={inputStyle} />
                                <button type="button" onClick={() => { const nf = tFeatures.filter((_, i) => i !== fi); const next = [...list]; next[idx] = { ...(t || {}), features: nf }; set('pricingTiersJson', JSON.stringify(next)) }} style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', color: '#dc2626', fontWeight: 700, fontFamily: FONT }}>×</button>
                              </div>
                            ))}
                            <button type="button" onClick={() => { const next = [...list]; next[idx] = { ...(t || {}), features: [...tFeatures, ''] }; set('pricingTiersJson', JSON.stringify(next)) }} style={{ padding: '7px 12px', borderRadius: '8px', border: '1px dashed #cbd5e1', background: '#f8fafc', cursor: 'pointer', fontSize: '0.78rem', color: '#0369a1', fontWeight: 700, fontFamily: FONT, width: 'fit-content' }}>+ Add feature</button>
                          </div>
                        </div>
                      </div>
                    )})}
                    <button type="button" onClick={() => set('pricingTiersJson', JSON.stringify([...list, { tier_name: '', tier_description: '', price_per_person: '', currency: formData.currency || 'USD', group_size: '', single_supplement: '', is_highlighted: false, features: [] }]))} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: 'linear-gradient(135deg,#f8fafc,#f1f5f9)', cursor: 'pointer', fontWeight: 800, color: '#0f172a', fontFamily: FONT, width: 'fit-content' }}>+ Add pricing tier</button>
                  </div>
                )
              })()}
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Requirements</label>
              {(() => {
                const req = safeJsonParse(formData.requirementsJson, {})
                const val = (k) => (req && typeof req === 'object') ? (req[k] ?? '') : ''
                const setReq = (k, v) => {
                  const next = { ...(req && typeof req === 'object' ? req : {}) }
                  next[k] = v
                  set('requirementsJson', JSON.stringify(next))
                }
                return (
                  <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '12px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                    <input type="number" value={val('min_age')} onChange={e => setReq('min_age', e.target.value === '' ? '' : Number(e.target.value))} placeholder="Min age" style={inputStyle} />
                    <input type="number" value={val('min_advance_booking')} onChange={e => setReq('min_advance_booking', e.target.value === '' ? '' : Number(e.target.value))} placeholder="Min advance booking (days)" style={inputStyle} />
                    <input type="text" value={val('fitness_level')} onChange={e => setReq('fitness_level', e.target.value)} placeholder="Fitness level" style={inputStyle} />
                    <input type="text" value={val('passport_validity')} onChange={e => setReq('passport_validity', e.target.value)} placeholder="Passport validity" style={inputStyle} />
                    <input type="text" value={val('visa_required')} onChange={e => setReq('visa_required', e.target.value)} placeholder="Visa required" style={inputStyle} />
                    <input type="text" value={val('vaccinations')} onChange={e => setReq('vaccinations', e.target.value)} placeholder="Vaccinations" style={inputStyle} />
                    <input type="text" value={val('optional_addon')} onChange={e => setReq('optional_addon', e.target.value)} placeholder="Optional add-on (e.g. Airport transfer + dinner $50/guest)" style={{...inputStyle, gridColumn:'1/-1'}} />
                    <input type="text" value={val('deposit_notes')} onChange={e => setReq('deposit_notes', e.target.value)} placeholder="Deposit notes (e.g. park regulations and safety)" style={{...inputStyle, gridColumn:'1/-1'}} />
                  </div>
                )
              })()}
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Benefits</label>
              {(() => {
                const benefits = safeJsonParse(formData.benefitsJson, [])
                const list = Array.isArray(benefits) ? benefits : []
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {list.length === 0 && (
                      <div style={{ padding: '12px', borderRadius: '10px', border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '0.85rem' }}>No benefits yet. Add a benefit.</div>
                    )}
                    {list.map((b, idx) => (
                      <div key={idx} style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '12px', display: 'grid', gridTemplateColumns: '1fr auto', gap: '10px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                          <input type="text" value={b?.title ?? ''} onChange={e => {
                            const next = [...list]
                            next[idx] = { ...(b || {}), title: e.target.value }
                            set('benefitsJson', JSON.stringify(next))
                          }} placeholder="Benefit title" style={inputStyle} />
                          <textarea value={b?.description ?? ''} onChange={e => {
                            const next = [...list]
                            next[idx] = { ...(b || {}), description: e.target.value }
                            set('benefitsJson', JSON.stringify(next))
                          }} placeholder="Benefit description" rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
                        </div>
                        <button type="button" onClick={() => {
                          const next = list.filter((_, i) => i !== idx)
                          set('benefitsJson', JSON.stringify(next))
                        }} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontWeight: 700, color: '#dc2626', fontFamily: FONT, height: 'fit-content' }}>Remove</button>
                      </div>
                    ))}
                    <button type="button" onClick={() => set('benefitsJson', JSON.stringify([...list, { title: '', description: '' }]))} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: 'linear-gradient(135deg,#f8fafc,#f1f5f9)', cursor: 'pointer', fontWeight: 800, color: '#0f172a', fontFamily: FONT, width: 'fit-content' }}>+ Add benefit</button>
                  </div>
                )
              })()}
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Reviews / Testimonials</label>
              {(() => {
                const reviews = safeJsonParse(formData.reviewsJson, [])
                const list = Array.isArray(reviews) ? reviews : []
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {list.length === 0 && (
                      <div style={{ padding: '12px', borderRadius: '10px', border: '1px dashed #cbd5e1', color: '#64748b', fontSize: '0.85rem' }}>No reviews yet. Add a testimonial.</div>
                    )}
                    {list.map((r, idx) => (
                      <div key={idx} style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '14px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <input type="text" value={r?.author ?? ''} onChange={e => { const next = [...list]; next[idx] = { ...(r || {}), author: e.target.value }; set('reviewsJson', JSON.stringify(next)) }} placeholder="Author name" style={inputStyle} />
                        <input type="text" value={r?.role ?? ''} onChange={e => { const next = [...list]; next[idx] = { ...(r || {}), role: e.target.value }; set('reviewsJson', JSON.stringify(next)) }} placeholder='Role (e.g. "Verified Traveller")' style={inputStyle} />
                        <div style={{ gridColumn: '1 / -1' }}>
                          <textarea value={r?.quote ?? ''} onChange={e => { const next = [...list]; next[idx] = { ...(r || {}), quote: e.target.value }; set('reviewsJson', JSON.stringify(next)) }} placeholder="Review quote / testimonial text" rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
                        </div>
                        <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: '120px 1fr auto', gap: '10px', alignItems: 'center' }}>
                          <input type="number" min="1" max="5" value={r?.rating ?? 5} onChange={e => { const next = [...list]; next[idx] = { ...(r || {}), rating: e.target.value === '' ? 5 : Number(e.target.value) }; set('reviewsJson', JSON.stringify(next)) }} placeholder="Rating (1-5)" style={inputStyle} />
                          <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontFamily: FONT }}>Rating out of 5 stars</span>
                          <button type="button" onClick={() => { const next = list.filter((_, i) => i !== idx); set('reviewsJson', JSON.stringify(next)) }} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontWeight: 700, color: '#dc2626', fontFamily: FONT }}>Remove</button>
                        </div>
                      </div>
                    ))}
                    <button type="button" onClick={() => set('reviewsJson', JSON.stringify([...list, { author: '', role: '', quote: '', rating: 5 }]))} style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: 'linear-gradient(135deg,#f8fafc,#f1f5f9)', cursor: 'pointer', fontWeight: 800, color: '#0f172a', fontFamily: FONT, width: 'fit-content' }}>+ Add review</button>
                  </div>
                )
              })()}
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Tour Images</label>
              {(() => {
                const imgs = safeJsonParse(formData.tourImagesJson, {})
                const val = (k) => (imgs && typeof imgs === 'object') ? (imgs[k] ?? '') : ''
                const setImg = (k, v) => {
                  const next = { ...(imgs && typeof imgs === 'object' ? imgs : {}) }
                  next[k] = v
                  set('tourImagesJson', JSON.stringify(next))
                }
                return (
                  <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '12px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                    <input type="text" value={val('hero_image')} onChange={e => setImg('hero_image', e.target.value)} placeholder="Hero image (filename/URL)" style={inputStyle} />
                    <input type="text" value={val('logo')} onChange={e => setImg('logo', e.target.value)} placeholder="Logo (filename/URL)" style={inputStyle} />
                    <input type="text" value={val('gallery_images')} onChange={e => setImg('gallery_images', e.target.value)} placeholder="Gallery images (comma-separated)" style={inputStyle} />
                  </div>
                )
              })()}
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
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', marginBottom: '4px' }}>SEO & Media <span style={{ fontSize: '0.8rem', fontWeight: 400, color: '#587089' }}>(optional)</span></h3>
            </div>

            {/* META TITLE */}
            <div>
              <label style={labelStyle}>SEO Meta Title <span style={{ fontWeight: 400, color: '#94a3b8' }}>(optional)</span></label>
              <input type="text" value={formData.metaTitle} onChange={e => set('metaTitle', e.target.value)} placeholder="e.g., Rwanda Gorilla Trekking Tour | Forever Young Tours" style={inputStyle} />
            </div>

            {/* META DESCRIPTION */}
            <div>
              <label style={labelStyle}>SEO Meta Description <span style={{ fontWeight: 400, color: '#94a3b8' }}>(optional)</span></label>
              <textarea value={formData.metaDescription} onChange={e => set('metaDescription', e.target.value)} placeholder="Brief description for search engines (under 160 chars)..." rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* KEYWORDS */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>SEO Keywords <span style={{ fontWeight: 400, color: '#94a3b8' }}>(optional)</span></label>
              <input type="text" value={formData.keywords} onChange={e => set('keywords', e.target.value)} placeholder="e.g., Rwanda tour, gorilla trekking, African safari" style={inputStyle} />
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
                value={formData.imageUrl && !formData.imageUrl.startsWith('/9j') && !formData.imageUrl.startsWith('iVBOR') ? formData.imageUrl : ''}
                onChange={e => {
                  const url = e.target.value
                  set('imageUrl', url)
                  setImagePreview(url || null)
                }}
                placeholder="Or paste an image URL directly"
                style={{ ...inputStyle, marginTop: '10px' }}
              />
            </div>

            {/* BUTTONS */}
            <div style={{ gridColumn:'1/-1', display:'flex', gap:'10px', justifyContent:'flex-end', paddingTop:'8px' }}>
              <button type="button" onClick={resetForm} style={{ padding:'10px 20px', background:'#f1f5f9', color:'#64748b', border:'none', borderRadius:'10px', cursor:'pointer', fontWeight:700, fontSize:'0.875rem', fontFamily:FONT }}>Cancel</button>
              <button type="submit" disabled={loading} style={{ padding:'10px 24px', background: loading?'#94a3b8':'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', border:'none', borderRadius:'10px', cursor: loading?'not-allowed':'pointer', fontWeight:700, fontSize:'0.875rem', fontFamily:FONT, boxShadow:'0 4px 12px rgba(14,165,233,0.3)' }}>
                {loading ? 'Saving…' : editingId ? 'Update Tour' : 'Create Tour'}
              </button>
            </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TOURS TABLE */}
      <div style={{ background:'white', borderRadius:'16px', border:'1px solid #e2e8f0', overflow:'hidden', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ background:'#f8fafc' }}>
                {['','Tour','Destination','Category','Price','Duration','Status','Actions'].map(h=>(
                  <th key={h} style={{ padding:'12px 14px', textAlign:'left', fontSize:'0.68rem', fontWeight:700, color:'#94a3b8', letterSpacing:'0.06em', textTransform:'uppercase', borderBottom:'1px solid #f1f5f9', whiteSpace:'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoadingTours ? (
                <tr><td colSpan={8} style={{ padding:'60px', textAlign:'center', color:'#94a3b8', fontSize:'0.875rem' }}>Loading tours…</td></tr>
              ) : displayTours.length === 0 ? (
                <tr><td colSpan={8} style={{ padding:'60px', textAlign:'center' }}>
                  <Map size={40} style={{ color:'#e2e8f0', margin:'0 auto 12px' }} />
                  <p style={{ color:'#94a3b8', fontSize:'0.875rem' }}>No tours yet. Click “New Tour” to add one.</p>
                </td></tr>
              ) : displayTours.map((tour, i) => {
                const sm = TOUR_STATUS[tour.status] || TOUR_STATUS.inactive
                const imgSrc = tour.imageUrl
                  ? (tour.imageUrl.startsWith('data:')||tour.imageUrl.startsWith('http')||tour.imageUrl.startsWith('/') ? tour.imageUrl : `data:image/jpeg;base64,${tour.imageUrl}`)
                  : null
                return (
                  <tr key={tour._id} style={{ borderBottom:'1px solid #f8fafc', background:i%2===0?'white':'#fafbfc', transition:'background 0.12s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='#f0f9ff'}
                    onMouseLeave={e=>e.currentTarget.style.background=i%2===0?'white':'#fafbfc'}>
                    <td style={{ padding:'10px 14px' }}>
                      {imgSrc ? (
                        <img src={imgSrc} alt={tour.name} style={{ width:'56px', height:'40px', objectFit:'cover', borderRadius:'8px', border:'1px solid #e2e8f0' }}
                          onError={e=>{e.currentTarget.style.display='none';e.currentTarget.parentElement.innerHTML='<div style="width:56px;height:40px;background:linear-gradient(135deg,#e0f2fe,#bae6fd);border-radius:8px;display:flex;align-items:center;justify-content:center"><span style="font-size:0.6rem;color:#0369a1">No img</span></div>'}} />
                      ) : (
                        <div style={{ width:'56px', height:'40px', background:'linear-gradient(135deg,#e0f2fe,#bae6fd)', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center' }}>
                          <Map size={14} style={{ color:'#0369a1' }} />
                        </div>
                      )}
                    </td>
                    <td style={{ padding:'12px 14px', maxWidth:'200px' }}>
                      <div style={{ fontWeight:700, fontSize:'0.875rem', color:'#0f172a', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{tour.name}</div>
                      {tour.tourCode && <div style={{ fontSize:'0.7rem', color:'#94a3b8', marginTop:'2px' }}>{tour.tourCode}</div>}
                    </td>
                    <td style={{ padding:'12px 14px', fontSize:'0.82rem', color:'#475569', whiteSpace:'nowrap' }}>{tour.destination||'—'}</td>
                    <td style={{ padding:'12px 14px', fontSize:'0.75rem', color:'#64748b' }}>{(tour.category||'').replace(/_/g,' ')}</td>
                    <td style={{ padding:'12px 14px', fontSize:'0.875rem', fontWeight:800, color:'#0ea5e9' }}>${(tour.price||0).toLocaleString()}</td>
                    <td style={{ padding:'12px 14px', fontSize:'0.78rem', color:'#94a3b8', whiteSpace:'nowrap' }}>{tour.durationDays ? `${tour.durationDays}d` : tour.startDate||'—'}</td>
                    <td style={{ padding:'12px 14px' }}>
                      <div style={{ display:'flex', alignItems:'center', gap:'5px' }}>
                        <div style={{ width:'7px', height:'7px', borderRadius:'50%', background:sm.dot }} />
                        <span style={{ padding:'3px 9px', borderRadius:'20px', fontSize:'0.7rem', fontWeight:700, background:sm.bg, color:sm.color }}>{tour.status}</span>
                      </div>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <div style={{ display:'flex', gap:'5px' }}>
                        <button onClick={()=>handleEdit(tour)} style={{ padding:'6px 9px', background:'#e0f2fe', color:'#0369a1', border:'none', borderRadius:'7px', cursor:'pointer', display:'flex', alignItems:'center', gap:'3px', fontSize:'0.75rem', fontWeight:600 }}><Edit2 size={12}/> Edit</button>
                        <button onClick={()=>handleDelete(tour._id, tour.name)} style={{ padding:'6px 8px', background:'#fef2f2', color:'#dc2626', border:'none', borderRadius:'7px', cursor:'pointer' }}><Trash2 size={13}/></button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div style={{ padding:'12px 16px', borderTop:'1px solid #f1f5f9', fontSize:'0.78rem', color:'#94a3b8' }}>
          {displayTours.length} tour{displayTours.length!==1?'s':''}
        </div>
      </div>
    </div>
  )
})

TourManagement.displayName = 'TourManagement'

export default TourManagement
