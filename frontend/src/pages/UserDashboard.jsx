import React, { useState, useContext, useEffect, useMemo, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { AuthContext } from '../context/AuthContext'
import { useUserBookings, useTours, useCreateBooking, useUpdateBooking } from '../hooks/useConvex'
import UserDashboardLayout from '../layouts/UserDashboardLayout'
import UserSettings from './UserSettings'
import TourDetailModal from '../components/TourDetailModal'
import { MapPin, Users, DollarSign, CheckCircle, Clock, AlertCircle, Package, Star, Calendar, ArrowLeft, X, Search } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const UserDashboard = () => {
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)
  const [activeTab, setActiveTab] = useState('bookings')
  const userId = (() => {
    const stored = localStorage.getItem('fyt_userId')
    return stored && stored !== 'undefined' && stored !== 'null' ? stored : null
  })()
  const bookingsDataRaw = useUserBookings(userId)
  const bookings = useMemo(() => Array.isArray(bookingsDataRaw) ? bookingsDataRaw : [], [bookingsDataRaw])
  const toursRaw = useTours() ?? []
  const tours = useMemo(() => toursRaw, [toursRaw])
  const [bookingFilter, setBookingFilter] = useState('all')
  const [selectedTourForBooking, setSelectedTourForBooking] = useState(null)
  const [bookingFormData, setBookingFormData] = useState({
    participants: 1,
    travelDate: '',
    specialRequests: '',
  })
  const [bookingLoading, setBookingLoading] = useState(false)
  const [bookingError, setBookingError] = useState(null)
  const [selectedBookingForDetails, setSelectedBookingForDetails] = useState(null)
  const [editingBookingData, setEditingBookingData] = useState(null)
  const [selectedTourForDetails, setSelectedTourForDetails] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Redirect if not logged in
  useEffect(() => {
    if (!user && !userId) {
      navigate('/login', { replace: true })
    }
  }, [user, userId, navigate])

  // Filter bookings by status - memoize to prevent recalculation
  const filterBookings = useCallback(() => {
    if (bookingFilter === 'all') return bookings
    return bookings.filter((b) => b.status === bookingFilter)
  }, [bookingFilter, bookings])

  const createBooking = useCreateBooking()
  const updateBooking = useUpdateBooking()

  const handleBookNow = useCallback((tour) => {
    setSelectedTourForBooking(tour)
    setActiveTab('booking')
  }, [])

  const handleBookingFormChange = useCallback((e) => {
    const { name, value } = e.target
    if (name === 'participants') {
      setBookingFormData((prev) => ({ ...prev, [name]: parseInt(value) || 1 }))
    } else {
      setBookingFormData((prev) => ({ ...prev, [name]: value }))
    }
  }, [])

  const calculateTotal = useCallback(() => {
    if (!selectedTourForBooking) return 0
    return (selectedTourForBooking.price || 0) * bookingFormData.participants
  }, [selectedTourForBooking, bookingFormData.participants])

  const handleBookingSubmit = useCallback(async (e) => {
    e.preventDefault()
    setBookingError(null)

    if (!bookingFormData.travelDate) {
      const msg = 'Please select a travel date'
      setBookingError(msg)
      toast.warning(msg)
      return
    }

    setBookingLoading(true)

    try {
      const travelDate = new Date(bookingFormData.travelDate).getTime()
      await createBooking({
        tourId: selectedTourForBooking._id,
        customerName: `${user.firstName} ${user.lastName}`,
        customerEmail: user.email,
        travelDate: travelDate,
        participants: parseInt(bookingFormData.participants) || 1,
        totalAmount: calculateTotal(),
        userId: userId,
        specialRequests: bookingFormData.specialRequests,
      })

      toast.success('Booking confirmed')
      setSelectedTourForBooking(null)
      setBookingFormData({ participants: 1, travelDate: '', specialRequests: '' })
      setActiveTab('bookings')
    } catch (err) {
      const errorMsg = err.message || 'Booking failed. Please try again.'
      setBookingError(errorMsg)
      toast.error(errorMsg)
    } finally {
      setBookingLoading(false)
    }
  }, [selectedTourForBooking, bookingFormData, createBooking, user, userId, calculateTotal])

  const getStatusColor = useCallback((status) => {
    const colors = {
      pending: { bg: '#fef3c7', text: '#b45309', icon: Clock },
      confirmed: { bg: '#dcfce7', text: '#16a34a', icon: CheckCircle },
      completed: { bg: '#d1f4ff', text: '#0369a1', icon: CheckCircle },
      cancelled: { bg: '#fee2e2', text: '#dc2626', icon: AlertCircle },
    }
    return colors[status] || colors.pending
  }, [])

  const filteredBookings = useMemo(() => filterBookings(), [filterBookings])

  const bStats = useMemo(() => ({
    total:     bookings.length,
    pending:   bookings.filter(b=>b.status==='pending').length,
    confirmed: bookings.filter(b=>b.status==='confirmed').length,
    completed: bookings.filter(b=>b.status==='completed').length,
  }), [bookings])

  return (
    <UserDashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {/* BOOKINGS TAB */}
      {activeTab === 'bookings' && (
        <div>

          {/* HERO */}
          <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#0ea5e9 100%)', borderRadius:'20px', padding:'24px 28px', marginBottom:'18px', position:'relative', overflow:'hidden' }}>
            <div style={{ position:'absolute', top:'-30px', right:'-30px', width:'160px', height:'160px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
            <div style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'12px' }}>
              <div>
                <div style={{ fontSize:'0.68rem', fontWeight:700, color:'rgba(255,255,255,0.4)', letterSpacing:'0.12em', marginBottom:'4px' }}>MEMBER PORTAL</div>
                <h1 style={{ fontSize:'1.5rem', fontWeight:900, color:'white', letterSpacing:'-0.02em', marginBottom:'3px' }}>My Bookings</h1>
                <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.8rem' }}>Welcome back, {user?.firstName}! Track your adventures here.</p>
              </div>
              <button onClick={()=>setActiveTab('browse')}
                style={{ padding:'9px 18px', background:'white', color:'#0f172a', border:'none', borderRadius:'10px', cursor:'pointer', fontWeight:700, fontSize:'0.8rem', fontFamily:FONT, display:'flex', alignItems:'center', gap:'6px', flexShrink:0 }}>
                <Package size={14}/> Browse Tours
              </button>
            </div>
          </div>

          {/* STAT MINI CARDS */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(120px,1fr))', gap:'10px', marginBottom:'18px' }}>
            {[
              { label:'Total',     value: bStats.total,     color:'linear-gradient(135deg,#0ea5e9,#0369a1)', icon: Calendar },
              { label:'Pending',   value: bStats.pending,   color:'linear-gradient(135deg,#f59e0b,#d97706)', icon: Clock },
              { label:'Confirmed', value: bStats.confirmed, color:'linear-gradient(135deg,#22c55e,#16a34a)', icon: CheckCircle },
              { label:'Completed', value: bStats.completed, color:'linear-gradient(135deg,#8b5cf6,#7c3aed)', icon: Star },
            ].map(s=>{ const Icon=s.icon; return (
              <div key={s.label} style={{ background:'white', borderRadius:'14px', padding:'14px', border:'1px solid #e2e8f0', transition:'all 0.18s', cursor:'pointer' }}
                onClick={()=>setBookingFilter(s.label==='Total'?'all':s.label.toLowerCase())}
                onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 6px 16px rgba(0,0,0,0.07)'}}
                onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none'}}>
                <div style={{ width:'30px',height:'30px',borderRadius:'8px',background:s.color,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'8px',boxShadow:'0 3px 6px rgba(0,0,0,0.12)'}}><Icon size={13} style={{color:'white'}}/></div>
                <div style={{ fontSize:'1.35rem', fontWeight:900, color:'#0f172a', lineHeight:1, marginBottom:'2px' }}>{s.value}</div>
                <div style={{ fontSize:'0.68rem', color:'#64748b', fontWeight:600 }}>{s.label}</div>
              </div>
            )})}
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
            {['all', 'pending', 'confirmed', 'completed'].map((tab) => (
              <button key={tab} onClick={()=>setBookingFilter(tab)}
                style={{ padding:'8px 18px', borderRadius:'20px', fontWeight:700, whiteSpace:'nowrap', fontSize:'0.82rem', fontFamily:FONT, cursor:'pointer', transition:'all 0.18s', border:'none',
                  background: bookingFilter===tab ? 'linear-gradient(135deg,#0ea5e9,#0369a1)' : 'white',
                  color: bookingFilter===tab ? 'white' : '#475569',
                  boxShadow: bookingFilter===tab ? '0 4px 12px rgba(14,165,233,0.3)' : '0 1px 4px rgba(0,0,0,0.06)',
                  outline: bookingFilter===tab ? 'none' : '1.5px solid #e2e8f0' }}>
                {tab.charAt(0).toUpperCase()+tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Bookings List */}
          <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking) => {
                const si = getStatusColor(booking.status)
                const StatusIcon = si.icon
                const accentMap = { pending:'#f59e0b', confirmed:'#0ea5e9', completed:'#16a34a', cancelled:'#ef4444' }
                const accent = accentMap[booking.status] || '#94a3b8'
                const steps = ['Pending','Confirmed','Completed']
                const stepIdx = { pending:0, confirmed:1, completed:2, cancelled:-1 }[booking.status] ?? 0
                return (
                  <div key={booking._id}
                    style={{ background:'white', borderRadius:'16px', border:'1px solid #e2e8f0', borderLeft:`4px solid ${accent}`, overflow:'hidden', transition:'all 0.18s', boxShadow:'0 2px 8px rgba(0,0,0,0.04)' }}
                    onMouseEnter={e=>{e.currentTarget.style.boxShadow='0 8px 24px rgba(0,0,0,0.09)';e.currentTarget.style.transform='translateY(-1px)'}}
                    onMouseLeave={e=>{e.currentTarget.style.boxShadow='0 2px 8px rgba(0,0,0,0.04)';e.currentTarget.style.transform='translateY(0)'}}>

                    <div style={{ padding:'18px 20px' }}>
                      {/* Header row */}
                      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'14px', gap:'12px' }}>
                        <div style={{ minWidth:0 }}>
                          <div style={{ fontSize:'0.62rem', fontWeight:700, color:'#94a3b8', letterSpacing:'0.1em', marginBottom:'3px' }}>REF: {booking.bookingReference}</div>
                          <h3 style={{ fontSize:'1rem', fontWeight:800, color:'#0f172a', margin:0, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
                            {booking.tourName || 'Tour Booking'}
                          </h3>
                        </div>
                        <div style={{ display:'flex', alignItems:'center', gap:'6px', padding:'5px 12px', borderRadius:'20px', background:si.bg, flexShrink:0 }}>
                          <StatusIcon size={12} style={{ color:si.text }}/>
                          <span style={{ fontSize:'0.75rem', fontWeight:700, color:si.text, textTransform:'capitalize' }}>{booking.status}</span>
                        </div>
                      </div>

                      {/* Info chips */}
                      <div style={{ display:'flex', gap:'10px', flexWrap:'wrap', marginBottom:'16px' }}>
                        {[
                          { icon:Calendar,    val: new Date(booking.travelDate).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}) },
                          { icon:Users,       val: `${booking.participants} traveller${booking.participants>1?'s':''}` },
                          { icon:DollarSign,  val: `$${booking.totalAmount?.toLocaleString()}` },
                        ].map(({icon:Icon,val})=>(
                          <div key={val} style={{ display:'flex', alignItems:'center', gap:'5px', padding:'5px 10px', background:'#f8fafc', borderRadius:'8px', border:'1px solid #e2e8f0' }}>
                            <Icon size={12} style={{ color:'#64748b', flexShrink:0 }}/>
                            <span style={{ fontSize:'0.78rem', fontWeight:600, color:'#374151' }}>{val}</span>
                          </div>
                        ))}
                      </div>

                      {/* Step tracker */}
                      {booking.status !== 'cancelled' && (
                        <div style={{ display:'flex', alignItems:'center', gap:0, marginBottom:'16px' }}>
                          {steps.map((s,i)=>{
                            const done = i <= stepIdx
                            const active = i === stepIdx
                            return (
                              <React.Fragment key={s}>
                                <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'4px' }}>
                                  <div style={{ width:'22px', height:'22px', borderRadius:'50%', background: done ? accent : '#e2e8f0', display:'flex', alignItems:'center', justifyContent:'center', boxShadow: active ? `0 0 0 3px ${accent}30` : 'none', transition:'all 0.2s' }}>
                                    {done && i < stepIdx ? <CheckCircle size={12} style={{color:'white'}}/> : <div style={{width:'6px',height:'6px',borderRadius:'50%',background: done?'white':'#94a3b8'}}/>}
                                  </div>
                                  <span style={{ fontSize:'0.6rem', fontWeight: active?800:600, color: done?'#0f172a':'#94a3b8', whiteSpace:'nowrap' }}>{s}</span>
                                </div>
                                {i < steps.length-1 && <div style={{ flex:1, height:'2px', background: i < stepIdx ? accent : '#e2e8f0', marginBottom:'14px', transition:'background 0.3s' }}/>}
                              </React.Fragment>
                            )
                          })}
                        </div>
                      )}

                      {/* Footer */}
                      <div style={{ display:'flex', justifyContent:'flex-end', paddingTop:'12px', borderTop:'1px solid #f1f5f9' }}>
                        <button
                          onClick={()=>{ setSelectedBookingForDetails(booking); setEditingBookingData({ participants:booking.participants, travelDate:new Date(booking.travelDate).toISOString().split('T')[0], specialRequests:booking.specialRequests||'' }) }}
                          style={{ padding:'7px 16px', background:'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', border:'none', borderRadius:'9px', fontWeight:700, fontSize:'0.78rem', fontFamily:FONT, cursor:'pointer', display:'flex', alignItems:'center', gap:'5px', boxShadow:'0 3px 8px rgba(14,165,233,0.25)' }}
                          onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-1px)';e.currentTarget.style.boxShadow='0 6px 16px rgba(14,165,233,0.35)'}}
                          onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 3px 8px rgba(14,165,233,0.25)'}}>
                          View Details <ArrowLeft size={11} style={{transform:'rotate(180deg)'}}/>
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })
            ) : (
              <div style={{ background:'white', borderRadius:'20px', padding:'48px 24px', textAlign:'center', border:'2px dashed #e2e8f0' }}>
                <div style={{ width:'64px', height:'64px', borderRadius:'16px', background:'linear-gradient(135deg,#e0f2fe,#bae6fd)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
                  <Calendar size={28} style={{ color:'#0369a1' }}/>
                </div>
                <h3 style={{ fontSize:'1.05rem', fontWeight:800, color:'#0f172a', marginBottom:'6px' }}>No bookings found</h3>
                <p style={{ fontSize:'0.85rem', color:'#64748b', marginBottom:'20px', maxWidth:'280px', margin:'0 auto 20px' }}>Browse our tours and book your next unforgettable adventure.</p>
                <button onClick={()=>setActiveTab('browse')}
                  style={{ padding:'10px 22px', background:'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', border:'none', borderRadius:'12px', fontWeight:700, fontSize:'0.875rem', fontFamily:FONT, cursor:'pointer', boxShadow:'0 4px 14px rgba(14,165,233,0.3)', display:'inline-flex', alignItems:'center', gap:'7px' }}>
                  <Package size={14}/> Browse Tours
                </button>
              </div>
            )}
          </div>

          {/* BOOKING DETAILS MODAL */}
          {selectedBookingForDetails && (() => {
            const mSI = getStatusColor(selectedBookingForDetails.status)
            const mAccent = { pending:'#f59e0b', confirmed:'#0ea5e9', completed:'#16a34a', cancelled:'#ef4444' }[selectedBookingForDetails.status] || '#94a3b8'
            const fieldStyle = { width:'100%', padding:'10px 14px', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontSize:'0.875rem', fontFamily:FONT, boxSizing:'border-box', outline:'none', background:'#fafafa', color:'#0f172a' }
            return (
              <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.55)', backdropFilter:'blur(4px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000, padding:'16px' }}
                onClick={e=>{ if(e.target===e.currentTarget){ setSelectedBookingForDetails(null); setEditingBookingData(null) }}}>
                <div style={{ background:'white', borderRadius:'20px', width:'100%', maxWidth:'560px', maxHeight:'90vh', overflowY:'auto', boxShadow:'0 32px 80px rgba(0,0,0,0.3)', display:'flex', flexDirection:'column' }}>

                  {/* Modal Header */}
                  <div style={{ background:`linear-gradient(135deg,#0f172a,#1e3a5f)`, padding:'22px 24px', borderRadius:'20px 20px 0 0', position:'relative', overflow:'hidden' }}>
                    <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'100px', height:'100px', borderRadius:'50%', background:'rgba(255,255,255,0.05)' }}/>
                    <div style={{ position:'relative', zIndex:1, display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                      <div>
                        <div style={{ fontSize:'0.62rem', fontWeight:700, color:'rgba(255,255,255,0.4)', letterSpacing:'0.1em', marginBottom:'4px' }}>BOOKING DETAILS</div>
                        <h2 style={{ fontSize:'1.1rem', fontWeight:900, color:'white', margin:0, marginBottom:'8px' }}>
                          {selectedBookingForDetails.tourName || 'Tour Booking'}
                        </h2>
                        <div style={{ display:'flex', alignItems:'center', gap:'8px', flexWrap:'wrap' }}>
                          <span style={{ fontSize:'0.7rem', color:'rgba(255,255,255,0.45)', fontWeight:600 }}>REF: {selectedBookingForDetails.bookingReference}</span>
                          <div style={{ display:'flex', alignItems:'center', gap:'5px', padding:'3px 10px', borderRadius:'20px', background:mSI.bg }}>
                            <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:mAccent }}/>
                            <span style={{ fontSize:'0.7rem', fontWeight:700, color:mSI.text, textTransform:'capitalize' }}>{selectedBookingForDetails.status}</span>
                          </div>
                        </div>
                      </div>
                      <button onClick={()=>{ setSelectedBookingForDetails(null); setEditingBookingData(null) }}
                        style={{ background:'rgba(255,255,255,0.1)', border:'none', borderRadius:'8px', cursor:'pointer', color:'rgba(255,255,255,0.7)', padding:'6px', display:'flex', flexShrink:0 }}
                        onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.2)'}
                        onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.1)'}>
                        <X size={16}/>
                      </button>
                    </div>
                  </div>

                  {/* Modal Body */}
                  <div style={{ padding:'22px 24px', display:'flex', flexDirection:'column', gap:'20px' }}>

                    {/* Summary tiles */}
                    <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'10px' }}>
                      {[
                        { label:'Travel Date',  val: new Date(selectedBookingForDetails.travelDate).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}), icon: Calendar },
                        { label:'Participants', val: `${selectedBookingForDetails.participants} person${selectedBookingForDetails.participants>1?'s':''}`, icon: Users },
                        { label:'Total Amount', val: `$${selectedBookingForDetails.totalAmount?.toLocaleString()}`, icon: DollarSign },
                      ].map(({label,val,icon:Icon})=>(
                        <div key={label} style={{ background:'#f8fafc', borderRadius:'12px', padding:'12px', border:'1px solid #e2e8f0', textAlign:'center' }}>
                          <Icon size={16} style={{ color:'#0369a1', marginBottom:'6px' }}/>
                          <div style={{ fontSize:'0.95rem', fontWeight:800, color:'#0f172a', marginBottom:'2px' }}>{val}</div>
                          <div style={{ fontSize:'0.62rem', fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.06em' }}>{label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Editable section — only for pending */}
                    {selectedBookingForDetails.status === 'pending' && editingBookingData && (
                      <div style={{ background:'#f8fafc', borderRadius:'14px', padding:'18px', border:'1px solid #e2e8f0' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'14px' }}>
                          <div style={{ width:'4px', height:'18px', borderRadius:'2px', background:'linear-gradient(#0ea5e9,#0369a1)' }}/>
                          <span style={{ fontSize:'0.82rem', fontWeight:800, color:'#0f172a' }}>Update Booking</span>
                        </div>
                        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'12px' }}>
                          <div>
                            <label style={{ display:'block', fontSize:'0.68rem', fontWeight:700, color:'#64748b', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'5px' }}>Participants</label>
                            <input type="number" value={editingBookingData.participants}
                              onChange={e=>setEditingBookingData(prev=>({...prev,participants:parseInt(e.target.value)||1}))}
                              min="1" max="20" style={fieldStyle}
                              onFocus={e=>e.target.style.borderColor='#0ea5e9'} onBlur={e=>e.target.style.borderColor='#e2e8f0'}/>
                          </div>
                          <div>
                            <label style={{ display:'block', fontSize:'0.68rem', fontWeight:700, color:'#64748b', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'5px' }}>Travel Date</label>
                            <input type="date" value={editingBookingData.travelDate}
                              onChange={e=>setEditingBookingData(prev=>({...prev,travelDate:e.target.value}))}
                              style={fieldStyle}
                              onFocus={e=>e.target.style.borderColor='#0ea5e9'} onBlur={e=>e.target.style.borderColor='#e2e8f0'}/>
                          </div>
                        </div>
                        <div>
                          <label style={{ display:'block', fontSize:'0.68rem', fontWeight:700, color:'#64748b', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'5px' }}>Special Requests</label>
                          <textarea value={editingBookingData.specialRequests}
                            onChange={e=>setEditingBookingData(prev=>({...prev,specialRequests:e.target.value}))}
                            rows={3} placeholder="Any special requirements…"
                            style={{...fieldStyle, resize:'vertical'}}
                            onFocus={e=>e.target.style.borderColor='#0ea5e9'} onBlur={e=>e.target.style.borderColor='#e2e8f0'}/>
                        </div>
                      </div>
                    )}

                    {/* Special requests read-only for non-pending */}
                    {selectedBookingForDetails.status !== 'pending' && selectedBookingForDetails.specialRequests && (
                      <div style={{ background:'#f8fafc', borderRadius:'12px', padding:'14px', border:'1px solid #e2e8f0' }}>
                        <div style={{ fontSize:'0.68rem', fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'5px' }}>Special Requests</div>
                        <p style={{ fontSize:'0.875rem', color:'#374151', margin:0 }}>{selectedBookingForDetails.specialRequests}</p>
                      </div>
                    )}

                  </div>

                  {/* Modal Footer */}
                  <div style={{ padding:'16px 24px', borderTop:'1px solid #f1f5f9', display:'flex', gap:'10px', justifyContent:'flex-end' }}>
                    <button onClick={()=>{ setSelectedBookingForDetails(null); setEditingBookingData(null) }}
                      style={{ padding:'9px 18px', background:'#f1f5f9', color:'#374151', border:'none', borderRadius:'10px', cursor:'pointer', fontWeight:600, fontSize:'0.875rem', fontFamily:FONT }}
                      onMouseEnter={e=>e.currentTarget.style.background='#e2e8f0'} onMouseLeave={e=>e.currentTarget.style.background='#f1f5f9'}>
                      Close
                    </button>
                    {selectedBookingForDetails.status === 'pending' && (
                      <button onClick={async()=>{
                          try {
                            if(!editingBookingData.travelDate){ toast.warning('Please select a travel date'); return }
                            await updateBooking({ id:selectedBookingForDetails._id, participants:editingBookingData.participants, travelDate:new Date(editingBookingData.travelDate).getTime(), specialRequests:editingBookingData.specialRequests })
                            toast.success('Booking updated successfully!')
                            setSelectedBookingForDetails(null); setEditingBookingData(null)
                          } catch(err){ toast.error('Error: '+err.message) }
                        }}
                        style={{ padding:'9px 22px', background:'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', border:'none', borderRadius:'10px', cursor:'pointer', fontWeight:700, fontSize:'0.875rem', fontFamily:FONT, boxShadow:'0 4px 12px rgba(14,165,233,0.3)' }}
                        onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-1px)';e.currentTarget.style.boxShadow='0 6px 18px rgba(14,165,233,0.4)'}}
                        onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 4px 12px rgba(14,165,233,0.3)'}}>Save Changes
                      </button>
                    )}
                  </div>

                </div>
              </div>
            )
          })()}
        </div>
      )}
      {activeTab === 'browse' && (
        <div>

          {/* HERO */}
          <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1a2f50 60%,#7c3aed 100%)', borderRadius:'20px', padding:'24px 28px', marginBottom:'18px', position:'relative', overflow:'hidden' }}>
            <div style={{ position:'absolute', top:'-30px', right:'-30px', width:'160px', height:'160px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
            <div style={{ position:'relative', zIndex:1 }}>
              <div style={{ fontSize:'0.68rem', fontWeight:700, color:'rgba(255,255,255,0.4)', letterSpacing:'0.12em', marginBottom:'4px' }}>EXPLORE</div>
              <h1 style={{ fontSize:'1.5rem', fontWeight:900, color:'white', letterSpacing:'-0.02em', marginBottom:'3px' }}>Browse Tours</h1>
              <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.8rem' }}>Click any tour to view full details, then book your adventure.</p>
            </div>
          </div>

          {/* Search */}
          <div style={{ position:'relative', marginBottom:'20px', maxWidth:'420px' }}>
            <Search size={16} style={{ position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)', color:'#94a3b8', pointerEvents:'none' }} />
            <input
              type="text" placeholder="Search tours by name or destination…"
              value={searchTerm} onChange={e=>setSearchTerm(e.target.value)}
              style={{ width:'100%', padding:'11px 14px 11px 38px', border:'1.5px solid #e2e8f0', borderRadius:'12px', fontSize:'0.875rem', fontFamily:FONT, boxSizing:'border-box', outline:'none', background:'white', color:'#0f172a' }}
              onFocus={e=>e.target.style.borderColor='#0ea5e9'}
              onBlur={e=>e.target.style.borderColor='#e2e8f0'}
            />
          </div>

          {/* Tours Grid */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(270px,1fr))', gap:'16px' }}>
            {(tours || []).filter(t =>
              !searchTerm ||
              (t.name||'').toLowerCase().includes(searchTerm.toLowerCase()) ||
              (t.destination||'').toLowerCase().includes(searchTerm.toLowerCase())
            ).map((tour) => (
              <div key={tour._id}
                style={{ background:'white', borderRadius:'18px', overflow:'hidden', border:'1px solid #e2e8f0', boxShadow:'0 2px 8px rgba(0,0,0,0.05)', cursor:'pointer', transition:'all 0.18s' }}
                onClick={()=>setSelectedTourForDetails(tour)}
                onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 12px 32px rgba(0,0,0,0.1)'}}
                onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 2px 8px rgba(0,0,0,0.05)'}}>

                {/* Image */}
                <div style={{ width:'100%', height:'172px', overflow:'hidden', background:'linear-gradient(135deg,#0f172a,#1e3a5f)', position:'relative' }}>
                  {tour.imageUrl && <img src={tour.imageUrl} alt={tour.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} onError={e=>e.currentTarget.style.display='none'}/>}
                  <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 50%)' }}/>
                  {tour.category && (
                    <div style={{ position:'absolute', top:'10px', left:'10px', padding:'3px 9px', borderRadius:'20px', background:'rgba(255,255,255,0.15)', backdropFilter:'blur(8px)', border:'1px solid rgba(255,255,255,0.25)', color:'white', fontSize:'0.65rem', fontWeight:700, letterSpacing:'0.06em', textTransform:'uppercase' }}>
                      {tour.category.replace(/_/g,' ')}
                    </div>
                  )}
                  <div style={{ position:'absolute', bottom:'10px', left:'12px' }}>
                    <p style={{ fontSize:'0.68rem', color:'rgba(255,255,255,0.6)', fontWeight:600, marginBottom:'1px' }}>FROM</p>
                    <p style={{ fontSize:'1.1rem', fontWeight:900, color:'white' }}>${tour.price||0}</p>
                  </div>
                </div>

                {/* Body */}
                <div style={{ padding:'14px 16px' }}>
                  <h3 style={{ fontSize:'0.95rem', fontWeight:800, color:'#0f172a', marginBottom:'6px', lineHeight:1.3 }}>{tour.name}</h3>
                  <div style={{ display:'flex', alignItems:'center', gap:'5px', marginBottom:'10px' }}>
                    <MapPin size={12} style={{ color:'#0ea5e9', flexShrink:0 }}/>
                    <span style={{ fontSize:'0.8rem', color:'#64748b' }}>{tour.destination||tour.destinationCountry||'—'}</span>
                  </div>
                  <div style={{ display:'flex', gap:'8px', marginBottom:'12px', flexWrap:'wrap' }}>
                    {[
                      { icon:Clock, val:`${tour.durationDays||5}d` },
                      { icon:Users, val:`${tour.minParticipants||1}–${tour.maxParticipants||12}` },
                    ].map(({icon:Icon,val})=>(
                      <div key={val} style={{ display:'flex', alignItems:'center', gap:'4px', padding:'3px 8px', background:'#f8fafc', borderRadius:'6px', border:'1px solid #e2e8f0' }}>
                        <Icon size={11} style={{ color:'#64748b' }}/>
                        <span style={{ fontSize:'0.72rem', fontWeight:600, color:'#374151' }}>{val}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={e=>{e.stopPropagation();setSelectedTourForDetails(tour)}}
                    style={{ width:'100%', padding:'8px', background:'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', border:'none', borderRadius:'10px', fontWeight:700, fontSize:'0.8rem', fontFamily:FONT, cursor:'pointer', boxShadow:'0 3px 8px rgba(14,165,233,0.25)', transition:'all 0.18s' }}
                    onMouseEnter={e=>{e.currentTarget.style.boxShadow='0 6px 16px rgba(14,165,233,0.4)'}}
                    onMouseLeave={e=>{e.currentTarget.style.boxShadow='0 3px 8px rgba(14,165,233,0.25)'}}>View Details</button>
                </div>
              </div>
            ))}
          </div>

          {(!tours || tours.length === 0) && (
            <div style={{ background:'white', borderRadius:'20px', padding:'48px 24px', textAlign:'center', border:'2px dashed #e2e8f0' }}>
              <div style={{ width:'64px', height:'64px', borderRadius:'16px', background:'linear-gradient(135deg,#e0f2fe,#bae6fd)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
                <Package size={28} style={{ color:'#0369a1' }}/>
              </div>
              <h3 style={{ fontSize:'1.05rem', fontWeight:800, color:'#0f172a', marginBottom:'6px' }}>No tours available</h3>
              <p style={{ fontSize:'0.85rem', color:'#64748b' }}>Check back soon for new adventures!</p>
            </div>
          )}

          {/* TOUR DETAIL MODAL */}
          <TourDetailModal
            tour={selectedTourForDetails}
            onClose={() => setSelectedTourForDetails(null)}
            onBookNow={() => {
              const t = selectedTourForDetails
              setSelectedTourForDetails(null)
              handleBookNow(t)
            }}
            FONT={FONT}
          />
        </div>
      )}

      {/* BOOKING TAB */}
      {activeTab === 'booking' && selectedTourForBooking && (
        <div>
          {/* Hero */}
          <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#0ea5e9 100%)', borderRadius:'20px', padding:'22px 28px', marginBottom:'20px', position:'relative', overflow:'hidden' }}>
            <div style={{ position:'absolute', top:'-30px', right:'-30px', width:'140px', height:'140px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }}/>
            <div style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'12px' }}>
              <div>
                <div style={{ fontSize:'0.68rem', fontWeight:700, color:'rgba(255,255,255,0.4)', letterSpacing:'0.12em', marginBottom:'4px' }}>BOOKING</div>
                <h1 style={{ fontSize:'1.4rem', fontWeight:900, color:'white', letterSpacing:'-0.02em', marginBottom:'2px' }}>{selectedTourForBooking.name}</h1>
                <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.78rem' }}>Complete the form below to confirm your reservation.</p>
              </div>
              <button onClick={()=>{ setSelectedTourForBooking(null); setActiveTab('browse') }}
                style={{ padding:'8px 16px', background:'rgba(255,255,255,0.12)', color:'white', border:'1px solid rgba(255,255,255,0.2)', borderRadius:'10px', cursor:'pointer', fontWeight:700, fontSize:'0.78rem', fontFamily:FONT, display:'flex', alignItems:'center', gap:'6px', flexShrink:0 }}
                onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.2)'}
                onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.12)'}>
                <ArrowLeft size={13}/> Back to Tours
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <div
                className="rounded-2xl p-8"
                style={{
                  background: 'white',
                  border: '1px solid rgba(14, 165, 233, 0.1)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)',
                }}
              >
                <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, marginBottom: '24px' }}>
                  Complete Your Booking
                </h2>

                {bookingError && (
                  <div className="mb-6 p-4 rounded-xl flex items-start gap-3" style={{ background: '#fee2e2', border: '1px solid #fca5a5' }}>
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p style={{ color: '#dc2626', fontFamily: FONT, fontSize: '0.9rem' }}>{bookingError}</p>
                  </div>
                )}

                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  {/* Participants */}
                  <div>
                    <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                      Number of Participants *
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3 top-3 w-5 h-5 text-sky-400" />
                      <input
                        type="number"
                        name="participants"
                        value={bookingFormData.participants}
                        onChange={handleBookingFormChange}
                        min="1"
                        max="20"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2"
                        style={{ borderColor: '#e0f2fe', fontFamily: FONT }}
                      />
                    </div>
                  </div>

                  {/* Travel Date */}
                  <div>
                    <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                      Preferred Travel Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-5 h-5 text-sky-400" />
                      <input
                        type="date"
                        name="travelDate"
                        value={bookingFormData.travelDate}
                        onChange={handleBookingFormChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2"
                        style={{ borderColor: '#e0f2fe', fontFamily: FONT }}
                      />
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                      Special Requests (Optional)
                    </label>
                    <textarea
                      name="specialRequests"
                      value={bookingFormData.specialRequests}
                      onChange={handleBookingFormChange}
                      placeholder="Any special requirements or preferences..."
                      rows="4"
                      className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2"
                      style={{ borderColor: '#e0f2fe', fontFamily: FONT, resize: 'none' }}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={bookingLoading}
                    className="w-full py-4 rounded-xl text-white font-bold text-lg transition-all hover:shadow-lg disabled:opacity-50"
                    style={{
                      background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                      boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)',
                      fontFamily: FONT,
                    }}
                  >
                    {bookingLoading ? 'Processing...' : 'Submit Booking Request'}
                  </button>
                </form>
              </div>
            </div>

            {/* Summary */}
            <div>
              <div
                className="rounded-2xl p-6 sticky top-32"
                style={{
                  background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                  border: '2px solid rgba(14, 165, 233, 0.2)',
                }}
              >
                <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT, marginBottom: '16px', textTransform: 'uppercase' }}>
                  Booking Summary
                </h3>

                <div className="space-y-4">
                  {/* Tour */}
                  <div className="pb-4 border-b" style={{ borderColor: 'rgba(14, 165, 233, 0.2)' }}>
                    <p style={{ fontSize: '0.8rem', color: '#999', fontFamily: FONT, marginBottom: '2px' }}>Tour</p>
                    <p style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>{selectedTourForBooking.name}</p>
                  </div>

                  {/* Participants */}
                  <div className="pb-4 border-b" style={{ borderColor: 'rgba(14, 165, 233, 0.2)' }}>
                    <p style={{ fontSize: '0.8rem', color: '#999', fontFamily: FONT, marginBottom: '2px' }}>Participants</p>
                    <p style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>{bookingFormData.participants} person{bookingFormData.participants > 1 ? 's' : ''}</p>
                  </div>

                  {/* Price */}
                  <div className="pb-4 border-b" style={{ borderColor: 'rgba(14, 165, 233, 0.2)' }}>
                    <p style={{ fontSize: '0.8rem', color: '#999', fontFamily: FONT, marginBottom: '2px' }}>Price per Person</p>
                    <p style={{ fontSize: '1rem', fontWeight: 700, color: '#0369a1', fontFamily: FONT }}>${selectedTourForBooking.price}</p>
                  </div>

                  {/* Total */}
                  <div className="pt-4">
                    <div className="flex justify-between items-center">
                      <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#587089', fontFamily: FONT }}>Total Amount</p>
                      <p style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0369a1', fontFamily: FONT }}>
                        ${calculateTotal()}
                      </p>
                    </div>
                  </div>

                  <div
                    className="mt-6 p-4 rounded-xl"
                    style={{ background: 'rgba(14, 165, 233, 0.1)', border: '1px solid rgba(14, 165, 233, 0.2)' }}
                  >
                    <p style={{ fontSize: '0.8rem', color: '#0369a1', fontFamily: FONT, fontWeight: 600 }}>
                      ℹ After submission, an admin will review your booking and send you confirmation details.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SETTINGS TAB */}
      {activeTab === 'settings' && (
        <div>
          <UserSettings />
        </div>
      )}
    </UserDashboardLayout>
  )
}

export default UserDashboard
