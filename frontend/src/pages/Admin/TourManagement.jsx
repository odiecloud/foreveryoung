import React, { useState, useRef, useMemo, useCallback, memo } from 'react'
import { useTours, useCreateTour, useCountries, useRegions, useUpdateTour, useUsers, useDeleteTour } from '../../hooks/useConvex'
import { useAuth } from '../../hooks/useAuth'
import { toast } from 'react-toastify'
import { Plus, Edit2, Trash2, Upload, X, Map, DollarSign, CheckCircle, Clock, Globe, Search } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const inp = {
  width: '100%', padding: '9px 13px', border: '1.5px solid #e2e8f0',
  borderRadius: '9px', fontSize: '0.875rem', fontFamily: FONT,
  boxSizing: 'border-box', outline: 'none', background: 'white', color: '#0f172a'
}
const lbl = {
  display: 'block', marginBottom: '5px', color: '#374151',
  fontWeight: 700, fontSize: '0.75rem', fontFamily: FONT,
  textTransform: 'uppercase', letterSpacing: '0.05em'
}

const CATEGORIES = [
  'adventure_tours','cultural_tours','city_break_tours','agro_tours',
  'cruises_tours','sports_tours','conference_tours','motorcoach_tours','rail_tours'
]

const DISCOVER_REGION_OPTIONS = [
  { slug: 'africa', label: 'Africa' },
  { slug: 'caribbean', label: 'Caribbean' },
  { slug: 'europe', label: 'Europe' },
  { slug: 'asia', label: 'Asia' },
  { slug: 'north-america', label: 'North America' },
  { slug: 'south-america', label: 'South America' },
  { slug: 'central-america', label: 'Central America' },
  { slug: 'oceania', label: 'Oceania' },
  { slug: 'middle-east', label: 'Middle East' },
]

const REGION_GROUP_SLUGS = {
  africa: ['africa', 'east-africa', 'west-africa', 'north-africa', 'central-africa', 'southern-africa'],
  europe: ['europe', 'western-europe', 'southern-europe', 'northern-europe', 'eastern-europe'],
  asia: ['asia', 'south-asia', 'southeast-asia', 'east-asia'],
  'north-america': ['north-america'],
  'central-america': ['central-america'],
  'caribbean': ['caribbean'],
  'south-america': ['south-america'],
  'middle-east': ['middle-east'],
  oceania: ['oceania'],
}

const TOUR_STATUS = {
  active:   { bg:'#dcfce7', color:'#16a34a' },
  draft:    { bg:'#fef3c7', color:'#d97706' },
  inactive: { bg:'#fee2e2', color:'#dc2626' },
}

const TABS = [
  { id: 'overview',    label: 'Overview' },
  { id: 'content',     label: 'Content & Itinerary' },
  { id: 'inclusions',  label: 'Inclusions / Exclusions' },
  { id: 'pricing',     label: 'Pricing' },
  { id: 'media',       label: 'Media' },
  { id: 'advanced',    label: 'Advanced' },
]

const EMPTY = {
  name:'', slug:'', tourCode:'', description:'', destination:'',
  regionId:'', countryId:'', category:'adventure_tours',
  durationDays:'', durationNights:'', groupSizeMin:'', groupSizeMax:'',
  tourType:'group', difficultyLevel:'moderate', status:'active',
  travelStyle:'', bestFor:'',
  itinerary:'', availableDates:'',
  inclusions:'', exclusions:'',
  transport:'', meals:'', permits:'', experiences:'',
  flights:'', insurance:'', personalExpenses:'',
  price:'', currency:'USD', depositPercent:'25',
  paymentPlan:'full_upfront', discounts:'', seatsRemaining:'',
  startDate:'', endDate:'',
  imageUrl:'', gallery:'',
  metaTitle:'', metaDescription:'', keywords:'',
  tourManager:'', emergencyContact:'',
  tourFeaturesJson:'', tourHighlightsJson:'', itineraryDaysJson:'',
  pricingTiersJson:'', requirementsJson:'', benefitsJson:'',
  tourImagesJson:'', reviewsJson:'',
  heroEyebrow:'', heroTitle:'', heroDescription:'', itinerarySubtitle:'',
  shortDescription:'', longDescription:'', supportLevel:'', bookingType:'',
  inclusionsSummary:'', commissionStructure:'advisor', riskLevel:'low',
  accommodationPerDay:'', activitiesPerDay:'', videos:'',
}

const Field = ({ label, children, span }) => (
  <div style={{ gridColumn: span ? '1 / -1' : undefined }}>
    <label style={lbl}>{label}</label>
    {children}
  </div>
)

const TourManagement = memo(() => {
  const { user: authUser } = useAuth()
  const toursRaw = useTours(undefined) ?? []
  const allCountriesRaw = useCountries('active') ?? []
  const allRegionsRaw = useRegions('active') ?? []
  const usersRaw = useUsers() ?? []

  const tours = useMemo(() => toursRaw, [toursRaw])
  const allRegions = useMemo(() => Object.values(allRegionsRaw.reduce((a,r)=>{ if(!a[r._id]) a[r._id]=r; return a },{})), [allRegionsRaw])
  const allCountries = useMemo(() => Object.values(allCountriesRaw.reduce((a,c)=>{ if(!a[c._id]) a[c._id]=c; return a },{})), [allCountriesRaw])
  const [form, setForm] = useState(EMPTY)

  const discoverRegions = useMemo(() => {
    const getRepresentativeRegion = (slug, label) => {
      const direct = allRegions.find(r => r.slug === slug || r.name.toLowerCase() === label.toLowerCase())
      if (direct) return { ...direct, name: label, __discoverSlug: slug }
      const group = REGION_GROUP_SLUGS[slug] || []
      const candidate = allRegions.find(r => group.includes(r.slug))
      return candidate ? { ...candidate, name: label, __discoverSlug: slug } : null
    }

    const major = DISCOVER_REGION_OPTIONS
      .map(option => getRepresentativeRegion(option.slug, option.label))
      .filter(Boolean)

    if (form.regionId && !major.some(r => r._id === form.regionId)) {
      const current = allRegions.find(r => r._id === form.regionId || r.slug === form.regionId || r.name.toLowerCase() === form.regionId.toLowerCase())
      if (current) {
        major.push(current)
      }
    }
    return major
  }, [allRegions, form.regionId])

  const adminUser = useMemo(() =>
    usersRaw.find(u => u.role === 'super_admin' || u.role === 'admin') ||
    usersRaw.find(u => u.email === authUser?.email) ||
    usersRaw[0]
  , [usersRaw, authUser])
  const createTour = useCreateTour()
  const updateTour = useUpdateTour()
  const deleteTour = useDeleteTour()

  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [imgPreview, setImgPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const fileRef = useRef(null)
  const [inclItems, setInclItems] = useState([])
  const [exclItems, setExclItems] = useState([])
  const [galleryItems, setGalleryItems] = useState([])
  const [galleryUrlInput, setGalleryUrlInput] = useState('')
  const galleryFileRef = useRef(null)

  // Itinerary builder helpers (derived from form state, not inside JSX)
  const itineraryDays = useMemo(() => {
    try { const p = JSON.parse(form.itineraryDaysJson || '[]'); return Array.isArray(p) ? p : [] }
    catch { return [] }
  }, [form.itineraryDaysJson])

  const updateItineraryDays = useCallback((next) => {
    setForm(p => ({ ...p, itineraryDaysJson: JSON.stringify(next) }))
  }, [])

  const addItineraryDay = useCallback(() => {
    setForm(p => {
      const current = (() => { try { const parsed = JSON.parse(p.itineraryDaysJson||'[]'); return Array.isArray(parsed)?parsed:[] } catch{return[]} })()
      return { ...p, itineraryDaysJson: JSON.stringify([...current, { day_number: current.length + 1, day_title: '', day_description: '' }]) }
    })
  }, [])

  const removeItineraryDay = useCallback((idx) => {
    setForm(p => {
      const current = (() => { try { const parsed = JSON.parse(p.itineraryDaysJson||'[]'); return Array.isArray(parsed)?parsed:[] } catch{return[]} })()
      const next = current.filter((_,i) => i !== idx).map((d,i) => ({ ...d, day_number: i + 1 }))
      return { ...p, itineraryDaysJson: JSON.stringify(next) }
    })
  }, [])

  const patchItineraryDay = useCallback((idx, key, val) => {
    setForm(p => {
      const current = (() => { try { const parsed = JSON.parse(p.itineraryDaysJson||'[]'); return Array.isArray(parsed)?parsed:[] } catch{return[]} })()
      const next = current.map((d,i) => i === idx ? { ...d, [key]: val } : d)
      return { ...p, itineraryDaysJson: JSON.stringify(next) }
    })
  }, [])

  const generateItinerarySlots = useCallback(() => {
    setForm(p => {
      const n = parseInt(p.durationDays) || 0; if (!n) return p
      const current = (() => { try { const parsed = JSON.parse(p.itineraryDaysJson||'[]'); return Array.isArray(parsed)?parsed:[] } catch{return[]} })()
      const slots = Array.from({ length: n }, (_, i) => ({
        day_number: i + 1,
        day_title: current[i]?.day_title || '',
        day_description: current[i]?.day_description || '',
      }))
      return { ...p, itineraryDaysJson: JSON.stringify(slots) }
    })
  }, [])

  const filteredCountries = useMemo(() => {
    if (!form.regionId) return allCountries
    const selectedRegion = allRegions.find(r => r._id === form.regionId || r.slug === form.regionId || r.name.toLowerCase() === form.regionId?.toLowerCase())
    const selectedRegionSlug = selectedRegion?.slug || form.regionId || ''
    const groupKey = Object.keys(REGION_GROUP_SLUGS).find(key => REGION_GROUP_SLUGS[key].includes(selectedRegionSlug))
    const groupSlugs = groupKey ? REGION_GROUP_SLUGS[groupKey] : [selectedRegionSlug]
    const groupRegionIds = allRegions
      .filter(r => groupSlugs.includes(r.slug))
      .map(r => r._id)
    return allCountries.filter(c =>
      c.regionId === form.regionId || groupRegionIds.includes(c.regionId)
    )
  }, [form.regionId, allRegions, allCountries])

  const addInclusionItem  = useCallback(() => setInclItems(p => [...p, '']), [])
  const removeInclusionItem = useCallback((idx) => setInclItems(p => p.filter((_, i) => i !== idx)), [])
  const patchInclusionItem  = useCallback((idx, val) => setInclItems(p => p.map((item, i) => i === idx ? val : item)), [])
  const addExclusionItem  = useCallback(() => setExclItems(p => [...p, '']), [])
  const removeExclusionItem = useCallback((idx) => setExclItems(p => p.filter((_, i) => i !== idx)), [])
  const patchExclusionItem  = useCallback((idx, val) => setExclItems(p => p.map((item, i) => i === idx ? val : item)), [])

  React.useEffect(() => {
    if (!showModal) return
    const esc = e => { if (e.key === 'Escape') closeModal() }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [showModal])

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const closeModal = () => {
    setForm(EMPTY); setImgPreview(null); setEditingId(null)
    setShowModal(false); setActiveTab('overview')
    setInclItems([]); setExclItems([]); setGalleryItems([]); setGalleryUrlInput('')
  }

  const openNew = () => { setForm(EMPTY); setImgPreview(null); setEditingId(null); setActiveTab('overview'); setInclItems([]); setExclItems([]); setGalleryItems([]); setGalleryUrlInput(''); setShowModal(true) }

  const openEdit = (t) => {
    setForm({
      name: t.name||'', slug: t.slug||'', tourCode: t.tourCode||'',
      description: t.description||'', destination: t.destination||'',
      regionId: t.regionId||'', countryId: t.countryId||'',
      category: t.category||'adventure_tours',
      durationDays: t.durationDays?.toString()||'',
      durationNights: t.durationNights?.toString()||'',
      groupSizeMin: (t.minParticipants||t.groupSizeMin)?.toString()||'',
      groupSizeMax: (t.maxParticipants||t.groupSizeMax)?.toString()||'',
      tourType: t.tourType||'group', difficultyLevel: t.difficultyLevel||'moderate',
      status: t.status||'active', travelStyle: t.travelStyle||'', bestFor: t.bestFor||'',
      itinerary: t.itinerary||'', availableDates: t.availableDates||'',
      inclusions: t.inclusions||'', exclusions: t.exclusions||'',
      transport: t.transport||'', meals: t.meals||'', permits: t.permits||'',
      experiences: t.experiences||'', flights: t.flights||'',
      insurance: t.insurance||'', personalExpenses: t.personalExpenses||'',
      price: t.price?.toString()||'', currency: t.currency||'USD',
      depositPercent: t.depositPercent?.toString()||'25',
      paymentPlan: t.paymentPlan||'full_upfront', discounts: t.discounts||'',
      seatsRemaining: t.seatsRemaining?.toString()||'',
      startDate: t.startDate||'', endDate: t.endDate||'',
      imageUrl: t.imageUrl||'', gallery: t.gallery||'',
      metaTitle: t.metaTitle||'', metaDescription: t.metaDescription||'',
      keywords: t.keywords||'', tourManager: t.tourManager||'',
      emergencyContact: t.emergencyContact||'',
      tourFeaturesJson: t.tourFeaturesJson||'',
      tourHighlightsJson: t.tourHighlightsJson||'',
      itineraryDaysJson: t.itineraryDaysJson||'',
      pricingTiersJson: t.pricingTiersJson||'',
      requirementsJson: t.requirementsJson||'',
      benefitsJson: t.benefitsJson||'',
      tourImagesJson: t.tourImagesJson||'',
      reviewsJson: t.reviewsJson||'',
      heroEyebrow: t.heroEyebrow||'', heroTitle: t.heroTitle||'',
      heroDescription: t.heroDescription||'', itinerarySubtitle: t.itinerarySubtitle||'',
      shortDescription: t.shortDescription||'', longDescription: t.longDescription||'',
      supportLevel: t.supportLevel||'', bookingType: t.bookingType||'',
      inclusionsSummary: t.inclusionsSummary||'',
      commissionStructure: t.commissionStructure||'advisor',
      riskLevel: t.riskLevel||'low',
      accommodationPerDay: t.accommodationPerDay||'',
      activitiesPerDay: t.activitiesPerDay||'', videos: t.videos||'',
    })
    setImgPreview(t.imageUrl ? (t.imageUrl.startsWith('data:') ? t.imageUrl : `data:image/jpeg;base64,${t.imageUrl}`) : null)
    setEditingId(t._id); setActiveTab('overview')
    setInclItems(t.inclusions ? t.inclusions.split('\n').filter(s => s.trim()) : [])
    setExclItems(t.exclusions ? t.exclusions.split('\n').filter(s => s.trim()) : [])
    setGalleryItems((() => {
      if (!t.gallery) return []
      try { const arr = JSON.parse(t.gallery); return Array.isArray(arr) ? arr : [] }
      catch { return t.gallery.split(',').map(s => s.trim()).filter(Boolean) }
    })())
    setGalleryUrlInput('')
    setShowModal(true)
  }

  const compressImage = (file, maxDim = 800, targetKb = 120) => new Promise((resolve, reject) => {
    if (file.size > 5 * 1024 * 1024) { reject(new Error(`"${file.name}" is too large (max 5MB raw)`)); return }
    const reader = new FileReader()
    reader.onloadend = () => {
      const img = new Image()
      img.onload = () => {
        let w = img.width, h = img.height
        if (w > maxDim || h > maxDim) { const r = Math.min(maxDim/w, maxDim/h); w = Math.round(w*r); h = Math.round(h*r) }
        const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h
        canvas.getContext('2d').drawImage(img, 0, 0, w, h)
        let q = 0.7, dataUrl = canvas.toDataURL('image/jpeg', q), b64 = dataUrl.split(',')[1]
        while (b64.length > targetKb * 1024 && q > 0.1) { q = Math.round((q - 0.05) * 100) / 100; dataUrl = canvas.toDataURL('image/jpeg', q); b64 = dataUrl.split(',')[1] }
        resolve({ dataUrl, b64, kb: Math.round(b64.length * 0.75 / 1024) })
      }
      img.onerror = () => reject(new Error(`Failed to load "${file.name}"`))
      img.src = reader.result
    }
    reader.onerror = () => reject(new Error(`Failed to read "${file.name}"`))
    reader.readAsDataURL(file)
  })

  const handleImage = async e => {
    const file = e.target.files[0]; if (!file) return
    try {
      const { dataUrl, b64, kb } = await compressImage(file, 1400, 500)
      setImgPreview(dataUrl); set('imageUrl', b64)
      if (fileRef.current) fileRef.current.value = ''
      toast.success(`Hero image compressed to ~${kb}KB ✓`)
    } catch(err) { toast.error(err.message || 'Failed to process image') }
  }

  const handleGalleryUpload = async e => {
    const files = Array.from(e.target.files || []); if (!files.length) return
    const MAX_GALLERY = 8
    if (galleryItems.length + files.length > MAX_GALLERY) {
      toast.error(`Max ${MAX_GALLERY} gallery images allowed`); return
    }
    const errors = []
    const results = []
    for (const f of files) {
      try { results.push(await compressImage(f, 400, 50)) }
      catch(err) { errors.push(err.message) }
    }
    if (errors.length) toast.error(errors.join(' | '))
    if (results.length) {
      setGalleryItems(p => [...p, ...results.map(r => r.b64)])
      toast.success(`${results.length} image${results.length !== 1 ? 's' : ''} added ✓`)
    }
    if (galleryFileRef.current) galleryFileRef.current.value = ''
  }

  const addGalleryUrl = () => {
    const url = galleryUrlInput.trim(); if (!url) return
    setGalleryItems(p => [...p, url])
    setGalleryUrlInput('')
  }

  const removeGalleryItem = useCallback((idx) => setGalleryItems(p => p.filter((_, i) => i !== idx)), [])

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return
    try { await deleteTour(id); toast.success(`"${name}" deleted`) }
    catch(e) { toast.error('Error: ' + (e.message || 'Unknown error')) }
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (!adminUser?._id && !authUser?._id) { toast.error('Admin user not found'); return }
    if (!form.name || !form.slug || !form.destination || !form.durationDays || !form.price) {
      toast.warning('Fill in: name, slug, destination, duration, price'); return
    }
    setLoading(true)
    try {
      // Guard: estimate total document size before submitting
      const heroSize = form.imageUrl?.length || 0
      const gallerySize = galleryItems.reduce((a, s) => a + s.length, 0)
      const totalKb = Math.round((heroSize + gallerySize) * 0.75 / 1024)
      if (heroSize + gallerySize > 800 * 1024) {
        toast.error(`Images too large (~${totalKb}KB combined). Remove some gallery images and try again.`)
        setLoading(false); return
      }
      const country = allCountries.find(c => c._id === form.countryId)
      const payload = {
        name: form.name, slug: form.slug, tourCode: form.tourCode||undefined,
        description: form.description||undefined, shortDescription: form.shortDescription||undefined,
        longDescription: form.longDescription||undefined, heroEyebrow: form.heroEyebrow||undefined,
        heroTitle: form.heroTitle||undefined, heroDescription: form.heroDescription||undefined,
        itinerarySubtitle: form.itinerarySubtitle||undefined,
        destination: form.destination, destinationCountry: country?.name || form.destination,
        countryId: form.countryId||undefined, regionId: form.regionId||undefined,
        category: form.category, price: parseFloat(form.price), basePrice: parseFloat(form.price),
        currency: form.currency||'USD', depositPercent: parseFloat(form.depositPercent)||25,
        duration: `${form.durationDays} days`, durationDays: parseInt(form.durationDays),
        durationNights: form.durationNights ? parseInt(form.durationNights) : undefined,
        groupSizeMin: parseInt(form.groupSizeMin)||1, groupSizeMax: parseInt(form.groupSizeMax)||20,
        minParticipants: parseInt(form.groupSizeMin)||1, maxParticipants: parseInt(form.groupSizeMax)||20,
        tourType: form.tourType, difficultyLevel: form.difficultyLevel||'moderate',
        status: form.status, travelStyle: form.travelStyle||undefined, bestFor: form.bestFor||undefined,
        availableDates: form.availableDates||undefined,
        inclusions: inclItems.filter(s=>s.trim()).length ? inclItems.filter(s=>s.trim()).join('\n') : undefined,
        exclusions: exclItems.filter(s=>s.trim()).length ? exclItems.filter(s=>s.trim()).join('\n') : undefined,
        transport: form.transport||undefined, meals: form.meals||undefined,
        permits: form.permits||undefined, experiences: form.experiences||undefined,
        flights: form.flights||undefined, insurance: form.insurance||undefined,
        personalExpenses: form.personalExpenses||undefined,
        paymentPlan: form.paymentPlan||undefined, discounts: form.discounts||undefined,
        seatsRemaining: form.seatsRemaining ? parseInt(form.seatsRemaining) : undefined,
        startDate: form.startDate||undefined, endDate: form.endDate||undefined,
        imageUrl: form.imageUrl||undefined, gallery: galleryItems.length ? JSON.stringify(galleryItems) : undefined,
        videos: form.videos||undefined,
        metaTitle: form.metaTitle||undefined, metaDescription: form.metaDescription||undefined,
        keywords: form.keywords||undefined, tourManager: form.tourManager||undefined,
        emergencyContact: form.emergencyContact||undefined, riskLevel: form.riskLevel||'low',
        supportLevel: form.supportLevel||undefined, bookingType: form.bookingType||undefined,
        inclusionsSummary: form.inclusionsSummary||undefined,
        commissionStructure: form.commissionStructure||undefined,
        accommodationPerDay: form.accommodationPerDay||undefined,
        activitiesPerDay: form.activitiesPerDay||undefined,
        tourFeaturesJson: form.tourFeaturesJson||undefined,
        tourHighlightsJson: form.tourHighlightsJson||undefined,
        itineraryDaysJson: form.itineraryDaysJson||undefined,
        // Auto-generate plain itinerary text from structured days
        itinerary: (() => {
          if (!form.itineraryDaysJson) return form.itinerary||undefined
          try {
            const days = JSON.parse(form.itineraryDaysJson)
            if (!Array.isArray(days) || days.length === 0) return form.itinerary||undefined
            return days.map(d => `Day ${d.day_number}: ${d.day_title||''}${d.day_description ? ' — ' + d.day_description : ''}`).join('\n')
          } catch { return form.itinerary||undefined }
        })(),
        pricingTiersJson: form.pricingTiersJson||undefined,
        requirementsJson: form.requirementsJson||undefined,
        benefitsJson: form.benefitsJson||undefined,
        tourImagesJson: form.tourImagesJson||undefined,
        reviewsJson: form.reviewsJson||undefined,
        featured: false,
      }
      if (editingId) {
        await updateTour(editingId, payload)
        toast.success('Tour updated ✓')
      } else {
        await createTour({ ...payload, createdBy: adminUser?._id || authUser._id })
        toast.success('Tour created ✓')
      }
      closeModal()
    } catch(e) { toast.error('Error: ' + (e.message||'Unknown error')) }
    finally { setLoading(false) }
  }

  const stats = useMemo(() => ({
    total: tours.length,
    active: tours.filter(t=>t.status==='active').length,
    draft: tours.filter(t=>t.status==='draft').length,
    destinations: [...new Set(tours.map(t=>t.destination).filter(Boolean))].length,
  }), [tours])

  const filtered = useMemo(() => {
    if (!search.trim()) return tours
    const q = search.toLowerCase()
    return tours.filter(t =>
      t.name?.toLowerCase().includes(q) ||
      t.destination?.toLowerCase().includes(q) ||
      t.category?.toLowerCase().includes(q)
    )
  }, [tours, search])

  return (
    <div style={{ fontFamily: FONT }}>

      {/* HERO HEADER */}
      <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#0ea5e9 100%)', borderRadius:'20px', padding:'28px 32px', marginBottom:'24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'160px', height:'160px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
        <div style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'16px' }}>
          <div>
            <div style={{ fontSize:'0.7rem', fontWeight:700, color:'rgba(255,255,255,0.45)', letterSpacing:'0.12em', marginBottom:'6px' }}>MANAGEMENT</div>
            <h1 style={{ fontSize:'1.75rem', fontWeight:900, color:'white', letterSpacing:'-0.02em', marginBottom:'4px' }}>Tours</h1>
            <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.875rem', margin:0 }}>{stats.total} tours · {stats.active} active · {stats.destinations} destinations</p>
          </div>
          <button onClick={openNew} style={{ padding:'11px 22px', background:'white', color:'#0f172a', border:'none', borderRadius:'12px', cursor:'pointer', fontWeight:700, display:'flex', alignItems:'center', gap:'8px', fontSize:'0.875rem', fontFamily:FONT }}>
            <Plus size={15}/> New Tour
          </button>
        </div>
      </div>

      {/* STAT CARDS */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))', gap:'12px', marginBottom:'20px' }}>
        {[
          { label:'Total',        value: stats.total,        grad:'linear-gradient(135deg,#0ea5e9,#0369a1)', icon: Map },
          { label:'Active',       value: stats.active,       grad:'linear-gradient(135deg,#22c55e,#16a34a)', icon: CheckCircle },
          { label:'Drafts',       value: stats.draft,        grad:'linear-gradient(135deg,#f59e0b,#d97706)', icon: Clock },
          { label:'Destinations', value: stats.destinations, grad:'linear-gradient(135deg,#6366f1,#4338ca)', icon: Globe },
        ].map(c => { const Icon = c.icon; return (
          <div key={c.label} style={{ background:'white', borderRadius:'14px', padding:'18px', border:'1px solid #e2e8f0' }}>
            <div style={{ width:'36px', height:'36px', borderRadius:'10px', background:c.grad, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'10px' }}><Icon size={16} style={{color:'white'}}/></div>
            <div style={{ fontSize:'1.6rem', fontWeight:900, color:'#0f172a', lineHeight:1, marginBottom:'3px' }}>{c.value}</div>
            <div style={{ fontSize:'0.73rem', color:'#64748b', fontWeight:600 }}>{c.label}</div>
          </div>
        )})}
      </div>

      {/* SEARCH */}
      <div style={{ position:'relative', marginBottom:'16px' }}>
        <Search size={15} style={{ position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)', color:'#94a3b8' }} />
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search tours by name, destination, category..." style={{ ...inp, paddingLeft:'36px', borderRadius:'10px' }} />
      </div>

      {/* TOUR LIST */}
      <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign:'center', padding:'48px', background:'white', borderRadius:'14px', border:'1px solid #e2e8f0', color:'#94a3b8' }}>No tours found</div>
        ) : filtered.map(t => {
          const sc = TOUR_STATUS[t.status] || TOUR_STATUS.inactive
          return (
            <div key={t._id} style={{ background:'white', borderRadius:'14px', border:'1px solid #e2e8f0', padding:'16px 20px', display:'flex', alignItems:'center', gap:'14px', flexWrap:'wrap', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
              {t.imageUrl ? (
                <img src={t.imageUrl.startsWith('data:') || t.imageUrl.startsWith('http') || t.imageUrl.startsWith('/') ? t.imageUrl : `data:image/jpeg;base64,${t.imageUrl}`} alt={t.name} style={{ width:'60px', height:'46px', borderRadius:'8px', objectFit:'cover', flexShrink:0 }} onError={e=>{e.currentTarget.style.display='none'}} />
              ) : (
                <div style={{ width:'60px', height:'46px', borderRadius:'8px', background:'linear-gradient(135deg,#0c4a6e,#0ea5e9)', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center' }}><Map size={18} style={{color:'white'}}/></div>
              )}
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:'flex', alignItems:'center', gap:'8px', flexWrap:'wrap', marginBottom:'3px' }}>
                  <p style={{ fontWeight:800, color:'#0f172a', fontSize:'0.92rem', margin:0, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', maxWidth:'300px' }}>{t.name}</p>
                  <span style={{ background:sc.bg, color:sc.color, padding:'2px 9px', borderRadius:'9999px', fontSize:'0.72rem', fontWeight:700, flexShrink:0 }}>{t.status}</span>
                </div>
                <div style={{ display:'flex', gap:'12px', flexWrap:'wrap', fontSize:'0.78rem', color:'#64748b' }}>
                  {t.destination && <span>📍 {t.destination}</span>}
                  {t.durationDays && <span>🕐 {t.durationDays}d</span>}
                  {t.price && <span>💵 {t.currency||'USD'} {t.price}</span>}
                  {t.category && <span>🏷 {t.category.replace(/_/g,' ')}</span>}
                </div>
              </div>
              <div style={{ display:'flex', gap:'8px', flexShrink:0 }}>
                <button onClick={() => openEdit(t)} style={{ padding:'7px 14px', background:'#f0f9ff', color:'#0369a1', border:'1px solid #bae6fd', borderRadius:'8px', fontWeight:700, cursor:'pointer', fontSize:'0.8rem', fontFamily:FONT, display:'flex', alignItems:'center', gap:'5px' }}>
                  <Edit2 size={13}/> Edit
                </button>
                <button onClick={() => handleDelete(t._id, t.name)} style={{ padding:'7px 14px', background:'#fee2e2', color:'#dc2626', border:'1px solid #fecaca', borderRadius:'8px', fontWeight:700, cursor:'pointer', fontSize:'0.8rem', fontFamily:FONT, display:'flex', alignItems:'center', gap:'5px' }}>
                  <Trash2 size={13}/> Delete
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* ── MODAL ── */}
      {showModal && (
        <div style={{ position:'fixed', inset:0, zIndex:60, background:'rgba(2,6,23,0.6)', backdropFilter:'blur(6px)', display:'flex', alignItems:'center', justifyContent:'center', padding:'16px' }} onMouseDown={e => { if(e.target===e.currentTarget) closeModal() }}>
          <div style={{ width:'min(960px,100%)', maxHeight:'94vh', background:'white', borderRadius:'20px', boxShadow:'0 30px 80px rgba(0,0,0,0.3)', overflow:'hidden', display:'flex', flexDirection:'column' }} onMouseDown={e=>e.stopPropagation()}>

            {/* Modal header */}
            <div style={{ background:'linear-gradient(135deg,#f8fafc,#f1f5f9)', padding:'16px 22px', borderBottom:'1px solid #e2e8f0', display:'flex', justifyContent:'space-between', alignItems:'center', flexShrink:0 }}>
              <div>
                <div style={{ fontSize:'0.7rem', fontWeight:800, color:'#64748b', letterSpacing:'0.12em' }}>{editingId ? 'EDIT TOUR' : 'NEW TOUR'}</div>
                <h2 style={{ fontSize:'1.05rem', fontWeight:900, color:'#0f172a', margin:0 }}>{editingId ? (form.name||'Edit Tour') : 'Create New Tour'}</h2>
              </div>
              <button onClick={closeModal} style={{ width:'34px', height:'34px', borderRadius:'9px', background:'#fee2e2', color:'#dc2626', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}><X size={15}/></button>
            </div>

            {/* Tab bar */}
            <div style={{ display:'flex', borderBottom:'1px solid #e2e8f0', background:'white', overflowX:'auto', flexShrink:0 }}>
              {TABS.map(tab => (
                <button key={tab.id} onClick={()=>setActiveTab(tab.id)} style={{ padding:'11px 18px', border:'none', borderBottom: activeTab===tab.id ? '2.5px solid #0ea5e9' : '2.5px solid transparent', background:'transparent', color: activeTab===tab.id ? '#0ea5e9' : '#64748b', fontWeight: activeTab===tab.id ? 800 : 600, fontSize:'0.82rem', cursor:'pointer', fontFamily:FONT, whiteSpace:'nowrap', flexShrink:0 }}>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <form onSubmit={handleSubmit} style={{ flex:1, overflowY:'auto', padding:'24px' }}>

              {/* ── TAB: OVERVIEW ── */}
              {activeTab === 'overview' && (
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:'14px' }}>
                  <Field label="Tour Name *"><input required value={form.name} onChange={e=>{set('name',e.target.value); if(!form.slug) set('slug',e.target.value.toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,''))}} style={inp} placeholder="Rwanda Signature Circuit" /></Field>
                  <Field label="Slug *"><input required value={form.slug} onChange={e=>set('slug',e.target.value)} style={inp} placeholder="rwanda-signature-circuit" /></Field>
                  <Field label="Tour Code"><input value={form.tourCode} onChange={e=>set('tourCode',e.target.value)} style={inp} placeholder="RWA-001" /></Field>
                  <Field label="Category *">
                    <select required value={form.category} onChange={e=>set('category',e.target.value)} style={inp}>
                      {CATEGORIES.map(c=><option key={c} value={c}>{c.replace(/_/g,' ')}</option>)}
                    </select>
                  </Field>
                  <Field label="Region">
                    <select value={form.regionId} onChange={e=>{set('regionId',e.target.value); set('countryId','')}} style={inp}>
                      <option value="">Select region</option>
                      {discoverRegions.map(r => {
                        const key = r._id || r.slug || r.__discoverSlug || r.name
                        const value = r._id || r.slug || r.__discoverSlug
                        return <option key={key} value={value}>{r.name}</option>
                      })}
                    </select>
                  </Field>
                  <Field label="Country">
                    <select
                      value={form.countryId || (form.destination ? `static-${form.destination}` : '')}
                      onChange={e => {
                        const val = e.target.value
                        if (val.startsWith('static-')) {
                          const name = val.replace('static-', '')
                          set('countryId', '')
                          set('destination', name)
                        } else {
                          set('countryId', val)
                          const c = filteredCountries.find(x => x._id === val)
                          if (c) set('destination', c.name)
                        }
                      }}
                      style={inp}
                    >
                      <option value="">{form.regionId ? 'Select country' : 'Select region first'}</option>
                      {filteredCountries.map(c => (
                        <option key={c._id} value={c._id}>{c.name}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Specific Destination *"><input required value={form.destination} onChange={e=>set('destination',e.target.value)} style={inp} placeholder="Volcanoes National Park" /></Field>
                  <Field label="Duration (days) *"><input required type="number" min="1" value={form.durationDays} onChange={e=>set('durationDays',e.target.value)} style={inp} placeholder="7" /></Field>
                  <Field label="Duration (nights)"><input type="number" min="0" value={form.durationNights} onChange={e=>set('durationNights',e.target.value)} style={inp} placeholder="6" /></Field>
                  <Field label="Min Group Size"><input type="number" min="1" value={form.groupSizeMin} onChange={e=>set('groupSizeMin',e.target.value)} style={inp} placeholder="2" /></Field>
                  <Field label="Max Group Size"><input type="number" min="1" value={form.groupSizeMax} onChange={e=>set('groupSizeMax',e.target.value)} style={inp} placeholder="16" /></Field>
                  <Field label="Tour Type">
                    <select value={form.tourType} onChange={e=>set('tourType',e.target.value)} style={inp}>
                      <option value="group">Group</option>
                      <option value="private">Private</option>
                      <option value="custom">Custom</option>
                    </select>
                  </Field>
                  <Field label="Difficulty">
                    <select value={form.difficultyLevel} onChange={e=>set('difficultyLevel',e.target.value)} style={inp}>
                      <option value="easy">Easy</option>
                      <option value="moderate">Moderate</option>
                      <option value="challenging">Challenging</option>
                      <option value="extreme">Extreme</option>
                    </select>
                  </Field>
                  <Field label="Status">
                    <select value={form.status} onChange={e=>set('status',e.target.value)} style={inp}>
                      <option value="active">Active</option>
                      <option value="draft">Draft</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </Field>
                  <Field label="Travel Style"><input value={form.travelStyle} onChange={e=>set('travelStyle',e.target.value)} style={inp} placeholder="Premium Guided" /></Field>
                  <Field label="Best For"><input value={form.bestFor} onChange={e=>set('bestFor',e.target.value)} style={inp} placeholder="Wildlife, Culture, Adventure" /></Field>
                  <Field label="Description" span><textarea value={form.description} onChange={e=>set('description',e.target.value)} rows={4} style={{...inp,resize:'vertical'}} placeholder="Describe the tour experience..." /></Field>
                  <Field label="Short Description (listing card)" span><textarea value={form.shortDescription} onChange={e=>set('shortDescription',e.target.value)} rows={2} style={{...inp,resize:'vertical'}} placeholder="1–3 sentence summary" /></Field>
                </div>
              )}

              {/* ── TAB: CONTENT & ITINERARY ── */}
              {activeTab === 'content' && (
                <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>

                  {/* Day builder */}
                  <div>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'10px', flexWrap:'wrap', gap:'8px' }}>
                      <div>
                        <label style={lbl}>Day-by-Day Itinerary</label>
                        <p style={{ fontSize:'0.75rem', color:'#94a3b8', fontFamily:FONT, margin:0 }}>
                          {itineraryDays.length} day{itineraryDays.length!==1?'s':''} added{form.durationDays ? ` · Package is ${form.durationDays} days` : ''}
                        </p>
                      </div>
                      <div style={{ display:'flex', gap:'8px' }}>
                        {parseInt(form.durationDays) > 0 && (
                          <button type="button" onClick={generateItinerarySlots} style={{ padding:'7px 14px', background:'#f0f9ff', color:'#0369a1', border:'1px solid #bae6fd', borderRadius:'8px', fontWeight:700, cursor:'pointer', fontSize:'0.78rem', fontFamily:FONT }}>
                            ⚡ Generate {form.durationDays} Slots
                          </button>
                        )}
                        <button type="button" onClick={addItineraryDay} style={{ padding:'7px 14px', background:'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', border:'none', borderRadius:'8px', fontWeight:700, cursor:'pointer', fontSize:'0.78rem', fontFamily:FONT }}>
                          + Add Day
                        </button>
                      </div>
                    </div>

                    {itineraryDays.length === 0 ? (
                      <div style={{ padding:'28px', borderRadius:'12px', border:'2px dashed #e2e8f0', textAlign:'center', color:'#94a3b8', background:'#f8fafc' }}>
                        <p style={{ fontWeight:600, margin:'0 0 4px', fontFamily:FONT }}>No days added yet</p>
                        <p style={{ fontSize:'0.82rem', margin:0, fontFamily:FONT }}>
                          {form.durationDays ? `Click "Generate ${form.durationDays} Slots" to pre-fill all days, or add manually.` : 'Set duration in Overview first, then generate slots.'}
                        </p>
                      </div>
                    ) : (
                      <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
                        {itineraryDays.map((d, idx) => (
                          <div key={idx} style={{ background:'white', border:'1.5px solid #e2e8f0', borderRadius:'12px', overflow:'hidden' }}>
                            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'10px 14px', background:'linear-gradient(135deg,#f0f9ff,#e0f2fe)', borderBottom:'1px solid #bae6fd' }}>
                              <span style={{ fontWeight:800, fontSize:'0.82rem', color:'#0369a1', fontFamily:FONT }}>Day {d.day_number}</span>
                              <button type="button" onClick={() => removeItineraryDay(idx)} style={{ background:'#fee2e2', color:'#dc2626', border:'none', borderRadius:'6px', padding:'4px 10px', cursor:'pointer', fontSize:'0.72rem', fontWeight:700, fontFamily:FONT }}>Remove</button>
                            </div>
                            <div style={{ padding:'12px 14px', display:'flex', flexDirection:'column', gap:'10px' }}>
                              <div>
                                <label style={{ ...lbl, marginBottom:'4px' }}>Title</label>
                                <input value={d.day_title||''} onChange={e=>patchItineraryDay(idx,'day_title',e.target.value)} style={inp} placeholder={`e.g. Arrival in ${form.destination||'destination'}`} />
                              </div>
                              <div>
                                <label style={{ ...lbl, marginBottom:'4px' }}>Description</label>
                                <textarea value={d.day_description||''} onChange={e=>patchItineraryDay(idx,'day_description',e.target.value)} rows={3} style={{...inp,resize:'vertical'}} placeholder="What happens this day — activities, transfers, meals..." />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <label style={lbl}>Available Dates</label>
                    <p style={{ fontSize:'0.75rem', color:'#94a3b8', fontFamily:FONT, margin:'0 0 6px' }}>Describe departure dates in plain text</p>
                    <textarea value={form.availableDates} onChange={e=>set('availableDates',e.target.value)} rows={3} style={{...inp,resize:'vertical'}} placeholder="e.g. Every Saturday year-round · Jan 15, Feb 1, Mar 10" />
                  </div>
                </div>
              )}

              {/* ── TAB: INCLUSIONS / EXCLUSIONS ── */}
              {activeTab === 'inclusions' && (
                <div style={{ display:'flex', flexDirection:'column', gap:'20px' }}>

                  {/* Included & Excluded lists */}
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' }}>

                    {/* INCLUDED */}
                    <div>
                      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'10px' }}>
                        <label style={{...lbl, color:'#16a34a', margin:0}}>✓ Included</label>
                        <button type="button" onClick={addInclusionItem} style={{ padding:'5px 12px', background:'linear-gradient(135deg,#22c55e,#16a34a)', color:'white', border:'none', borderRadius:'7px', fontWeight:700, cursor:'pointer', fontSize:'0.75rem', fontFamily:FONT }}>+ Add Item</button>
                      </div>
                      {inclItems.length === 0 ? (
                        <div style={{ padding:'20px', borderRadius:'10px', border:'2px dashed #bbf7d0', textAlign:'center', color:'#86efac', background:'#f0fdf4', fontSize:'0.82rem', fontFamily:FONT }}>
                          No items yet. Click "+ Add Item" to start.
                        </div>
                      ) : (
                        <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
                          {inclItems.map((item, idx) => (
                            <div key={idx} style={{ display:'flex', gap:'8px', alignItems:'center' }}>
                              <div style={{ width:'20px', height:'20px', borderRadius:'50%', background:'#dcfce7', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                                <span style={{ fontSize:'0.6rem', color:'#16a34a', fontWeight:900 }}>✓</span>
                              </div>
                              <input value={item} onChange={e=>patchInclusionItem(idx,e.target.value)} style={{...inp, flex:1, borderColor:'#bbf7d0', background:'#f0fdf4'}} placeholder="e.g. Airport transfers" />
                              <button type="button" onClick={()=>removeInclusionItem(idx)} style={{ width:'28px', height:'28px', borderRadius:'7px', background:'#fee2e2', color:'#dc2626', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><X size={13}/></button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* EXCLUDED */}
                    <div>
                      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'10px' }}>
                        <label style={{...lbl, color:'#dc2626', margin:0}}>✗ Excluded</label>
                        <button type="button" onClick={addExclusionItem} style={{ padding:'5px 12px', background:'linear-gradient(135deg,#f87171,#dc2626)', color:'white', border:'none', borderRadius:'7px', fontWeight:700, cursor:'pointer', fontSize:'0.75rem', fontFamily:FONT }}>+ Add Item</button>
                      </div>
                      {exclItems.length === 0 ? (
                        <div style={{ padding:'20px', borderRadius:'10px', border:'2px dashed #fecaca', textAlign:'center', color:'#fca5a5', background:'#fff5f5', fontSize:'0.82rem', fontFamily:FONT }}>
                          No items yet. Click "+ Add Item" to start.
                        </div>
                      ) : (
                        <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
                          {exclItems.map((item, idx) => (
                            <div key={idx} style={{ display:'flex', gap:'8px', alignItems:'center' }}>
                              <div style={{ width:'20px', height:'20px', borderRadius:'50%', background:'#fee2e2', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                                <span style={{ fontSize:'0.6rem', color:'#dc2626', fontWeight:900 }}>✗</span>
                              </div>
                              <input value={item} onChange={e=>patchExclusionItem(idx,e.target.value)} style={{...inp, flex:1, borderColor:'#fecaca', background:'#fff5f5'}} placeholder="e.g. International flights" />
                              <button type="button" onClick={()=>removeExclusionItem(idx)} style={{ width:'28px', height:'28px', borderRadius:'7px', background:'#fee2e2', color:'#dc2626', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><X size={13}/></button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                  </div>

                  {/* Inclusions Detail */}
                  <div style={{ borderTop:'1px solid #f1f5f9', paddingTop:'16px' }}>
                    <p style={{ fontSize:'0.8rem', fontWeight:700, color:'#374151', fontFamily:FONT, margin:'0 0 12px', textTransform:'uppercase', letterSpacing:'0.05em' }}>Inclusions Detail</p>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
                      <div><label style={lbl}>Transport</label><textarea value={form.transport} onChange={e=>set('transport',e.target.value)} rows={3} style={{...inp,resize:'vertical'}} placeholder="4x4 safari vehicles, airport transfers..." /></div>
                      <div><label style={lbl}>Meals</label><textarea value={form.meals} onChange={e=>set('meals',e.target.value)} rows={3} style={{...inp,resize:'vertical'}} placeholder="Breakfast & dinner daily, packed lunches on trek days..." /></div>
                      <div><label style={lbl}>Permits & Fees</label><textarea value={form.permits} onChange={e=>set('permits',e.target.value)} rows={3} style={{...inp,resize:'vertical'}} placeholder="Gorilla trekking permit, national park entry fees..." /></div>
                      <div><label style={lbl}>Experiences</label><textarea value={form.experiences} onChange={e=>set('experiences',e.target.value)} rows={3} style={{...inp,resize:'vertical'}} placeholder="Village cultural visit, cooking class, coffee farm tour..." /></div>
                      <div><label style={lbl}>Flights (if included)</label><input value={form.flights} onChange={e=>set('flights',e.target.value)} style={inp} placeholder="Internal flights KGL–FMM included" /></div>
                      <div><label style={lbl}>Insurance (if included)</label><input value={form.insurance} onChange={e=>set('insurance',e.target.value)} style={inp} placeholder="Medical evacuation cover included" /></div>
                      <div style={{ gridColumn:'1 / -1' }}><label style={lbl}>Personal Expenses Note</label><input value={form.personalExpenses} onChange={e=>set('personalExpenses',e.target.value)} style={inp} placeholder="Tips, souvenirs, optional drinks not included" /></div>
                      <div style={{ gridColumn:'1 / -1' }}><label style={lbl}>Inclusions Summary (short tagline)</label><input value={form.inclusionsSummary} onChange={e=>set('inclusionsSummary',e.target.value)} style={inp} placeholder="e.g. Permits, Lodging, Transport, Meals" /></div>
                    </div>
                  </div>

                </div>
              )}

              {/* ── TAB: PRICING ── */}
              {activeTab === 'pricing' && (
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:'14px' }}>
                  <Field label="Price per Person *"><input required type="number" min="0" step="0.01" value={form.price} onChange={e=>set('price',e.target.value)} style={inp} placeholder="2500" /></Field>
                  <Field label="Currency">
                    <select value={form.currency} onChange={e=>set('currency',e.target.value)} style={inp}>
                      {['USD','EUR','GBP','RWF','KES','ZAR'].map(c=><option key={c} value={c}>{c}</option>)}
                    </select>
                  </Field>
                  <Field label="Deposit % Required"><input type="number" min="0" max="100" value={form.depositPercent} onChange={e=>set('depositPercent',e.target.value)} style={inp} placeholder="25" /></Field>
                  <Field label="Payment Plan">
                    <select value={form.paymentPlan} onChange={e=>set('paymentPlan',e.target.value)} style={inp}>
                      <option value="full_upfront">Full Upfront</option>
                      <option value="deposit_60_30">Deposit + 60% + 30%</option>
                      <option value="deposit_50_50">Deposit + 50/50</option>
                      <option value="installments">Flexible Installments</option>
                    </select>
                  </Field>
                  <Field label="Seats Remaining"><input type="number" min="0" value={form.seatsRemaining} onChange={e=>set('seatsRemaining',e.target.value)} style={inp} placeholder="12" /></Field>
                  <Field label="Commission Structure">
                    <select value={form.commissionStructure} onChange={e=>set('commissionStructure',e.target.value)} style={inp}>
                      <option value="advisor">Advisor (Base)</option>
                      <option value="senior">Senior</option>
                      <option value="executive">Executive</option>
                    </select>
                  </Field>
                  <Field label="Operational Start Date"><input type="date" value={form.startDate} onChange={e=>set('startDate',e.target.value)} style={inp} /></Field>
                  <Field label="Operational End Date"><input type="date" value={form.endDate} onChange={e=>set('endDate',e.target.value)} style={inp} /></Field>
                  <Field label="Discounts & Offers" span><textarea value={form.discounts} onChange={e=>set('discounts',e.target.value)} rows={3} style={{...inp,resize:'vertical'}} placeholder="Early bird 10% off until March 1 · Group of 6+ gets 15% discount" /></Field>
                </div>
              )}

              {/* ── TAB: MEDIA ── */}
              {activeTab === 'media' && (
                <div style={{ display:'flex', flexDirection:'column', gap:'20px' }}>
                  <div>
                    <label style={lbl}>Hero Image</label>
                    <div style={{ border:'2px dashed #e2e8f0', borderRadius:'12px', padding:'20px', textAlign:'center', background:'#f8fafc' }}>
                      {imgPreview ? (
                        <div style={{ position:'relative', display:'inline-block' }}>
                          <img src={imgPreview} alt="Preview" style={{ maxWidth:'100%', maxHeight:'260px', borderRadius:'10px', objectFit:'cover', display:'block' }} />
                          <button type="button" onClick={()=>{setImgPreview(null); set('imageUrl','')}} style={{ position:'absolute', top:'8px', right:'8px', width:'28px', height:'28px', borderRadius:'50%', background:'#dc2626', color:'white', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}><X size={13}/></button>
                        </div>
                      ) : (
                        <div>
                          <Upload size={28} style={{ color:'#94a3b8', marginBottom:'10px' }} />
                          <p style={{ fontSize:'0.88rem', color:'#64748b', fontFamily:FONT, margin:'0 0 12px' }}>Upload tour image (JPG/PNG, auto-compressed)</p>
                          <button type="button" onClick={()=>fileRef.current?.click()} style={{ padding:'8px 20px', background:'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', border:'none', borderRadius:'8px', fontWeight:700, cursor:'pointer', fontFamily:FONT }}>Choose Image</button>
                        </div>
                      )}
                      <input ref={fileRef} type="file" accept="image/*" onChange={handleImage} style={{ display:'none' }} />
                    </div>
                    {!imgPreview && (
                      <div style={{ marginTop:'10px' }}>
                        <label style={{ ...lbl, marginBottom:'4px' }}>Or paste image URL</label>
                        <input value={form.imageUrl?.startsWith('data:') ? '' : (form.imageUrl||'')} onChange={e=>{ set('imageUrl',e.target.value); setImgPreview(e.target.value||null) }} style={inp} placeholder="https://..." />
                      </div>
                    )}
                  </div>
                  {/* ── GALLERY MANAGER ── */}
                  <div style={{ background:'#f8fafc', borderRadius:'14px', border:'1px solid #e2e8f0', padding:'18px' }}>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'12px', flexWrap:'wrap', gap:'10px' }}>
                      <div>
                        <label style={{...lbl, margin:0}}>Gallery Images</label>
                        <p style={{ fontSize:'0.75rem', color:'#94a3b8', fontFamily:FONT, margin:'2px 0 0' }}>
                          {galleryItems.length} image{galleryItems.length!==1?'s':''} · shown in tour detail sidebar (separate from thumbnail)
                        </p>
                      </div>
                      <button type="button" onClick={()=>galleryFileRef.current?.click()} style={{ padding:'7px 16px', background:'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', border:'none', borderRadius:'8px', fontWeight:700, cursor:'pointer', fontSize:'0.78rem', fontFamily:FONT, display:'flex', alignItems:'center', gap:'6px' }}>
                        <Upload size={13}/> Upload Images
                      </button>
                      <input ref={galleryFileRef} type="file" accept="image/*" multiple onChange={handleGalleryUpload} style={{ display:'none' }} />
                    </div>

                    {/* URL add row */}
                    <div style={{ display:'flex', gap:'8px', marginBottom:'14px' }}>
                      <input
                        value={galleryUrlInput}
                        onChange={e=>setGalleryUrlInput(e.target.value)}
                        onKeyDown={e=>{ if(e.key==='Enter'){ e.preventDefault(); addGalleryUrl() } }}
                        style={{...inp, flex:1}}
                        placeholder="Paste image URL then press Enter or click Add"
                      />
                      <button type="button" onClick={addGalleryUrl} disabled={!galleryUrlInput.trim()} style={{ padding:'9px 16px', background:'#f0f9ff', color:'#0369a1', border:'1.5px solid #bae6fd', borderRadius:'9px', fontWeight:700, cursor:'pointer', fontSize:'0.82rem', fontFamily:FONT, whiteSpace:'nowrap', opacity:galleryUrlInput.trim()?1:0.45 }}>Add URL</button>
                    </div>

                    {galleryItems.length === 0 ? (
                      <div style={{ padding:'28px', borderRadius:'10px', border:'2px dashed #e2e8f0', textAlign:'center', color:'#94a3b8', background:'white', fontSize:'0.82rem', fontFamily:FONT }}>
                        <Upload size={24} style={{ color:'#cbd5e1', marginBottom:'8px' }}/>
                        <p style={{ fontWeight:600, margin:'0 0 3px' }}>No gallery images yet</p>
                        <p style={{ margin:0, fontSize:'0.75rem' }}>Upload multiple files from device, or paste URLs one by one</p>
                      </div>
                    ) : (
                      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(110px,1fr))', gap:'10px' }}>
                        {galleryItems.map((src, idx) => (
                          <div key={idx} style={{ position:'relative', borderRadius:'10px', overflow:'hidden', border:'2px solid #e2e8f0', aspectRatio:'4/3', background:'#f1f5f9' }}>
                            <img
                              src={src.startsWith('data:')||src.startsWith('http') ? src : `data:image/jpeg;base64,${src}`}
                              alt={`Gallery ${idx+1}`}
                              style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
                              onError={e=>{e.currentTarget.style.display='none'}}
                            />
                            <button type="button" onClick={()=>removeGalleryItem(idx)} style={{ position:'absolute', top:'5px', right:'5px', width:'22px', height:'22px', borderRadius:'50%', background:'rgba(220,38,38,0.9)', color:'white', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', backdropFilter:'blur(4px)' }}>
                              <X size={11}/>
                            </button>
                            <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'3px 6px', background:'rgba(0,0,0,0.45)', fontSize:'0.62rem', color:'white', fontFamily:FONT, fontWeight:600 }}>#{idx+1}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    <label style={lbl}>Video URL</label>
                    <input value={form.videos} onChange={e=>set('videos',e.target.value)} style={inp} placeholder="https://youtube.com/watch?v=..." />
                  </div>
                </div>
              )}

              {/* ── TAB: ADVANCED ── */}
              {activeTab === 'advanced' && (
                <div style={{ display:'flex', flexDirection:'column', gap:'20px' }}>

                  {/* SEO */}
                  <div>
                    <p style={{ fontSize:'0.72rem', fontWeight:800, color:'#64748b', fontFamily:FONT, letterSpacing:'0.1em', textTransform:'uppercase', margin:'0 0 12px' }}>SEO</p>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
                      <div><label style={lbl}>Meta Title</label><input value={form.metaTitle} onChange={e=>set('metaTitle',e.target.value)} style={inp} placeholder="Rwanda 7-Day Safari | Forever Young Travel" /></div>
                      <div><label style={lbl}>Keywords</label><input value={form.keywords} onChange={e=>set('keywords',e.target.value)} style={inp} placeholder="rwanda, gorilla trekking, safari" /></div>
                      <div style={{ gridColumn:'1 / -1' }}><label style={lbl}>Meta Description</label><textarea value={form.metaDescription} onChange={e=>set('metaDescription',e.target.value)} rows={2} style={{...inp,resize:'vertical'}} placeholder="Discover Rwanda's best wildlife on this 7-day signature circuit..." /></div>
                    </div>
                  </div>

                  {/* Operations */}
                  <div style={{ borderTop:'1px solid #f1f5f9', paddingTop:'20px' }}>
                    <p style={{ fontSize:'0.72rem', fontWeight:800, color:'#64748b', fontFamily:FONT, letterSpacing:'0.1em', textTransform:'uppercase', margin:'0 0 12px' }}>Operations</p>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
                      <div><label style={lbl}>Tour Manager</label><input value={form.tourManager} onChange={e=>set('tourManager',e.target.value)} style={inp} placeholder="Jane Doe" /></div>
                      <div><label style={lbl}>Emergency Contact</label><input value={form.emergencyContact} onChange={e=>set('emergencyContact',e.target.value)} style={inp} placeholder="+250 788 000 000" /></div>
                      <div><label style={lbl}>Support Level</label><input value={form.supportLevel} onChange={e=>set('supportLevel',e.target.value)} style={inp} placeholder="24/7 FYT Operations" /></div>
                      <div><label style={lbl}>Booking Type</label><input value={form.bookingType} onChange={e=>set('bookingType',e.target.value)} style={inp} placeholder="Scheduled / Private" /></div>
                      <div>
                        <label style={lbl}>Risk Level</label>
                        <select value={form.riskLevel} onChange={e=>set('riskLevel',e.target.value)} style={inp}>
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Marketing Copy */}
                  <div style={{ borderTop:'1px solid #f1f5f9', paddingTop:'20px' }}>
                    <p style={{ fontSize:'0.72rem', fontWeight:800, color:'#64748b', fontFamily:FONT, letterSpacing:'0.1em', textTransform:'uppercase', margin:'0 0 12px' }}>Marketing Copy</p>
                    <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
                      <div><label style={lbl}>Long Description</label><textarea value={form.longDescription} onChange={e=>set('longDescription',e.target.value)} rows={5} style={{...inp,resize:'vertical'}} placeholder="Full detailed tour overview for brochures / landing pages" /></div>
                      <div><label style={lbl}>Hero Eyebrow</label><input value={form.heroEyebrow} onChange={e=>set('heroEyebrow',e.target.value)} style={inp} placeholder="Rwanda Premium Circuit" /></div>
                      <div><label style={lbl}>Hero Title</label><input value={form.heroTitle} onChange={e=>set('heroTitle',e.target.value)} style={inp} placeholder="Rwanda in 7 Days — Signature Circuit" /></div>
                      <div><label style={lbl}>Hero Description</label><textarea value={form.heroDescription} onChange={e=>set('heroDescription',e.target.value)} rows={3} style={{...inp,resize:'vertical'}} placeholder="Hero section tagline copy" /></div>
                    </div>
                  </div>

                </div>
              )}

              {/* ── FOOTER ACTIONS ── */}
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'24px', paddingTop:'20px', borderTop:'1px solid #f1f5f9' }}>
                <div style={{ display:'flex', gap:'8px' }}>
                  {TABS.map((tab, i) => {
                    const curr = TABS.findIndex(t=>t.id===activeTab)
                    if (i !== curr - 1 && i !== curr + 1) return null
                    const isPrev = i === curr - 1
                    return (
                      <button key={tab.id} type="button" onClick={()=>setActiveTab(tab.id)} style={{ padding:'9px 16px', background:'#f1f5f9', color:'#374151', border:'1px solid #e2e8f0', borderRadius:'9px', fontWeight:600, cursor:'pointer', fontSize:'0.82rem', fontFamily:FONT }}>
                        {isPrev ? `← ${tab.label}` : `${tab.label} →`}
                      </button>
                    )
                  })}
                </div>
                <div style={{ display:'flex', gap:'10px' }}>
                  <button type="button" onClick={closeModal} style={{ padding:'10px 20px', background:'transparent', color:'#64748b', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontWeight:600, cursor:'pointer', fontFamily:FONT }}>Cancel</button>
                  <button type="submit" disabled={loading} style={{ padding:'10px 28px', background:'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', border:'none', borderRadius:'10px', fontWeight:800, cursor:'pointer', fontFamily:FONT, fontSize:'0.92rem', opacity:loading?0.7:1 }}>
                    {loading ? 'Saving...' : (editingId ? 'Update Tour' : 'Create Tour')}
                  </button>
                </div>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  )
})

TourManagement.displayName = 'TourManagement'
export default TourManagement
