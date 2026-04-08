import React, { useState, useContext, useEffect, useMemo, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { AuthContext } from '../context/AuthContext'
import { useUserBookings, useTours, useCreateBooking, useUpdateBooking } from '../hooks/useConvex'
import UserDashboardLayout from '../layouts/UserDashboardLayout'
import UserSettings from './UserSettings'
import TourDetailModal from '../components/TourDetailModal'
import { MapPin, Users, DollarSign, CheckCircle, Clock, AlertCircle, Package, Star, Calendar, ArrowLeft, X } from 'lucide-react'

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

  return (
    <UserDashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {/* BOOKINGS TAB */}
      {activeTab === 'bookings' && (
        <div>
          {/*Top Section*/}
          <div className="flex justify-between items-start mb-12">
            <div>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, marginBottom: '4px' }}>
                My Bookings
              </h1>
              <p style={{ fontSize: '1rem', color: '#587089', fontFamily: FONT }}>
                Manage and track your tour bookings
              </p>
            </div>
          </div>

          {/* User Welcome Card */}
          {user && (
            <div
              className="rounded-2xl p-6 mb-8 flex justify-between items-center"
              style={{
                background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                boxShadow: '0 8px 24px rgba(14, 165, 233, 0.15)',
              }}
            >
              <div>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.95rem', fontFamily: FONT, marginBottom: '4px' }}>
                  Welcome back!
                </p>
                <h2 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 900, fontFamily: FONT }}>
                  {user.firstName} {user.lastName}
                </h2>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', fontFamily: FONT }}>
                  Total Bookings
                </p>
                <p style={{ color: 'white', fontSize: '2rem', fontWeight: 900, fontFamily: FONT }}>
                  {bookings.length}
                </p>
              </div>
            </div>
          )}

          {/* Filter Tabs */}
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
            {['all', 'pending', 'confirmed', 'completed'].map((tab) => (
              <button
                key={tab}
                onClick={() => setBookingFilter(tab)}
                className="px-6 py-3 rounded-full font-bold transition-all whitespace-nowrap"
                style={{
                  background: bookingFilter === tab ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : 'white',
                  color: bookingFilter === tab ? 'white' : '#0c1f32',
                  border: bookingFilter === tab ? 'none' : '2px solid #e0f2fe',
                  boxShadow: bookingFilter === tab ? '0 4px 15px rgba(14, 165, 233, 0.3)' : '0 2px 8px rgba(14, 165, 233, 0.06)',
                  fontFamily: FONT,
                  fontSize: '0.95rem',
                }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Bookings List */}
          <div className="space-y-4">
            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking) => {
                const statusInfo = getStatusColor(booking.status)
                const StatusIcon = statusInfo.icon
                return (
                  <div
                    key={booking._id}
                    className="rounded-2xl p-6 border hover:shadow-lg transition-all"
                    style={{
                      background: 'white',
                      border: '1px solid rgba(14, 165, 233, 0.1)',
                      boxShadow: '0 4px 12px rgba(14, 165, 233, 0.05)',
                    }}
                  >
                    <div className="flex justify-between items-start gap-4">
                      {/* Left: Info */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '4px' }}>
                              {booking.customerName}
                            </h3>
                            <p style={{ fontSize: '0.85rem', color: '#587089', fontFamily: FONT }}>
                              Booking Ref: {booking.bookingReference}
                            </p>
                          </div>
                          <div
                            className="px-4 py-2 rounded-full flex items-center gap-2"
                            style={{
                              background: statusInfo.bg,
                            }}
                          >
                            <StatusIcon className="w-4 h-4" style={{ color: statusInfo.text }} />
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: statusInfo.text, fontFamily: FONT, textTransform: 'capitalize' }}>
                              {booking.status}
                            </span>
                          </div>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p style={{ fontSize: '0.75rem', color: '#999', fontFamily: FONT, fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase' }}>
                              Destination
                            </p>
                            <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                              {booking.tourName || 'Tour'}
                            </p>
                          </div>
                          <div>
                            <p style={{ fontSize: '0.75rem', color: '#999', fontFamily: FONT, fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase' }}>
                              Travel Date
                            </p>
                            <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                              {new Date(booking.travelDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div>
                            <p style={{ fontSize: '0.75rem', color: '#999', fontFamily: FONT, fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase' }}>
                              Participants
                            </p>
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4 text-sky-500" />
                              <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                                {booking.participants}
                              </p>
                            </div>
                          </div>
                          <div>
                            <p style={{ fontSize: '0.75rem', color: '#999', fontFamily: FONT, fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase' }}>
                              Total Amount
                            </p>
                            <p style={{ fontSize: '1rem', fontWeight: 900, color: '#0369a1', fontFamily: FONT }}>
                              ${booking.totalAmount}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Right: Action Button */}
                      <button
                        onClick={() => {
                          setSelectedBookingForDetails(booking)
                          setEditingBookingData({
                            participants: booking.participants,
                            travelDate: new Date(booking.travelDate).toISOString().split('T')[0],
                            specialRequests: booking.specialRequests || '',
                          })
                        }}
                        className="px-6 py-3 rounded-xl text-white font-bold transition-all hover:shadow-lg"
                        style={{
                          background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                          boxShadow: '0 4px 15px rgba(14, 165, 233, 0.2)',
                          fontFamily: FONT,
                        }}
                      >
                        View Details
                      </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-6 pt-6 border-t" style={{ borderColor: 'rgba(14, 165, 233, 0.1)' }}>
                      <p style={{ fontSize: '0.75rem', color: '#999', fontFamily: FONT, fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase' }}>
                        Booking Progress
                      </p>
                      <div
                        className="h-2 rounded-full overflow-hidden"
                        style={{ background: '#e0f2fe' }}
                      >
                        <div
                          className="h-full transition-all duration-500"
                          style={{
                            width: booking.status === 'completed' ? '100%' : booking.status === 'confirmed' ? '66%' : booking.status === 'pending' ? '33%' : '0%',
                            background: booking.status === 'completed' ? '#16a34a' : booking.status === 'confirmed' ? '#0ea5e9' : '#f59e0b',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )
              })
            ) : (
              <div
                className="rounded-2xl p-12 text-center"
                style={{
                  background: 'white',
                  border: '2px dashed rgba(14, 165, 233, 0.2)',
                }}
              >
                <AlertCircle className="w-12 h-12 text-sky-300 mx-auto mb-4" />
                <p style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT, marginBottom: '8px' }}>
                  No bookings in this category
                </p>
                <p style={{ fontSize: '0.95rem', color: '#587089', fontFamily: FONT, marginBottom: '16px' }}>
                  Start by browsing and booking your next adventure
                </p>
                <button
                  onClick={() => setActiveTab('browse')}
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-white font-bold transition-all hover:shadow-lg"
                  style={{
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                    boxShadow: '0 4px 15px rgba(14, 165, 233, 0.2)',
                    fontFamily: FONT,
                  }}
                >
                  Browse Tours
                </button>
              </div>
            )}
          </div>

          {/* BOOKING DETAILS MODAL */}
          {selectedBookingForDetails && (
            <div style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000
            }}>
              <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '32px',
                maxWidth: '600px',
                width: '90%',
                maxHeight: '90vh',
                overflowY: 'auto',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
              }}>
                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: 900,
                  color: '#0c1f32',
                  marginBottom: '24px',
                  fontFamily: FONT
                }}>
                  Booking Details
                </h2>

                {/* Booking Info */}
                <div style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid rgba(14, 165, 233, 0.2)' }}>
                  <p style={{ fontSize: '0.875rem', color: '#587089', marginBottom: '4px', fontFamily: FONT, fontWeight: 600 }}>
                    Booking Reference
                  </p>
                  <p style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', marginBottom: '16px', fontFamily: FONT }}>
                    {selectedBookingForDetails.bookingReference}
                  </p>

                  <p style={{ fontSize: '0.875rem', color: '#587089', marginBottom: '4px', fontFamily: FONT, fontWeight: 600 }}>
                    Status
                  </p>
                  <div style={{
                    display: 'inline-block',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    fontFamily: FONT,
                    background: getStatusColor(selectedBookingForDetails.status).bg,
                    color: getStatusColor(selectedBookingForDetails.status).text,
                    marginBottom: '16px',
                    textTransform: 'capitalize'
                  }}>
                    {selectedBookingForDetails.status}
                  </div>
                </div>

                {/* Editable Fields (only if pending) */}
                {selectedBookingForDetails.status === 'pending' && editingBookingData && (
                  <div style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid rgba(14, 165, 233, 0.2)' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0c1f32', marginBottom: '16px', fontFamily: FONT }}>
                      Update Booking
                    </h3>

                    <div style={{ marginBottom: '16px' }}>
                      <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                        Participants
                      </label>
                      <input
                        type="number"
                        value={editingBookingData.participants}
                        onChange={(e) => setEditingBookingData(prev => ({ ...prev, participants: parseInt(e.target.value) || 1 }))}
                        min="1"
                        max="20"
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          border: '1px solid #e0f2fe',
                          borderRadius: '8px',
                          fontSize: '0.9rem',
                          fontFamily: FONT,
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                      <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                        Travel Date
                      </label>
                      <input
                        type="date"
                        value={editingBookingData.travelDate}
                        onChange={(e) => setEditingBookingData(prev => ({ ...prev, travelDate: e.target.value }))}
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          border: '1px solid #e0f2fe',
                          borderRadius: '8px',
                          fontSize: '0.9rem',
                          fontFamily: FONT,
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                      <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                        Special Requests
                      </label>
                      <textarea
                        value={editingBookingData.specialRequests}
                        onChange={(e) => setEditingBookingData(prev => ({ ...prev, specialRequests: e.target.value }))}
                        rows={3}
                        style={{
                          width: '100%',
                          padding: '10px 12px',
                          border: '1px solid #e0f2fe',
                          borderRadius: '8px',
                          fontSize: '0.9rem',
                          fontFamily: FONT,
                          boxSizing: 'border-box',
                          resize: 'vertical'
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Read-only Info */}
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                    <div>
                      <p style={{ fontSize: '0.875rem', color: '#587089', marginBottom: '4px', fontFamily: FONT, fontWeight: 600 }}>
                        Tour
                      </p>
                      <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#0c1f32', fontFamily: FONT }}>
                        {selectedBookingForDetails.tourName || 'Tour'}
                      </p>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.875rem', color: '#587089', marginBottom: '4px', fontFamily: FONT, fontWeight: 600 }}>
                        Total Amount
                      </p>
                      <p style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0369a1', fontFamily: FONT }}>
                        ${selectedBookingForDetails.totalAmount}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => {
                      setSelectedBookingForDetails(null)
                      setEditingBookingData(null)
                    }}
                    style={{
                      padding: '10px 20px',
                      background: '#e0f2fe',
                      color: '#0369a1',
                      border: 'none',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      fontFamily: FONT,
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Close
                  </button>
                  {selectedBookingForDetails.status === 'pending' && (
                    <button
                      onClick={async () => {
                        try {
                          if (!editingBookingData.travelDate) {
                            toast.warning('Please select a travel date', { position: 'top-right' })
                            return
                          }
                          const travelDateMs = new Date(editingBookingData.travelDate).getTime()
                          await updateBooking({
                            id: selectedBookingForDetails._id,
                            participants: editingBookingData.participants,
                            travelDate: travelDateMs,
                            specialRequests: editingBookingData.specialRequests,
                          })
                          toast.success('✓ Booking updated successfully!', { position: 'top-right' })
                          setSelectedBookingForDetails(null)
                          setEditingBookingData(null)
                        } catch (err) {
                          toast.error('Error updating booking: ' + err.message, { position: 'top-right' })
                        }
                      }}
                      style={{
                        padding: '10px 24px',
                        background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        fontFamily: FONT,
                        transition: 'all 0.3s ease',
                        boxShadow: '0 4px 15px rgba(14, 165, 233, 0.2)'
                      }}
                    >
                      Save Changes
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      {activeTab === 'browse' && (
        <div>
          <div style={{ marginBottom: '28px' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, marginBottom: '4px' }}>
              Browse Tours
            </h1>
            <p style={{ fontSize: '1rem', color: '#587089', fontFamily: FONT }}>
              Click any tour to view full details, then book your adventure
            </p>
          </div>

          {/* Search */}
          <div style={{ position: 'relative', marginBottom: '24px', maxWidth: '420px' }}>
            <input
              type="text"
              placeholder="Search tours by name or destination..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '11px 16px 11px 40px', border: '2px solid #e0f2fe', borderRadius: '10px', fontSize: '0.9rem', fontFamily: FONT, boxSizing: 'border-box', outline: 'none' }}
              onFocus={e => e.target.style.borderColor = '#0ea5e9'}
              onBlur={e => e.target.style.borderColor = '#e0f2fe'}
            />
            <svg style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" strokeWidth="2" /><path d="m21 21-4.35-4.35" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          {/* Tours Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {(tours || []).filter(t =>
              !searchTerm ||
              (t.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
              (t.destination || '').toLowerCase().includes(searchTerm.toLowerCase())
            ).map((tour) => (
              <div
                key={tour._id}
                className="rounded-2xl overflow-hidden transition-all"
                style={{ background: 'white', border: '1px solid rgba(14,165,233,0.12)', boxShadow: '0 4px 16px rgba(14,165,233,0.07)', cursor: 'pointer' }}
                onClick={() => setSelectedTourForDetails(tour)}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 10px 32px rgba(14,165,233,0.16)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,165,233,0.07)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                {/* Tour Image */}
                <div style={{ width: '100%', height: '180px', overflow: 'hidden', background: 'linear-gradient(135deg, #0c4a6e, #0ea5e9)', position: 'relative' }}>
                  {tour.imageUrl && (
                    <img src={tour.imageUrl} alt={tour.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />
                  )}
                  {tour.category && (
                    <div style={{ position: 'absolute', top: '10px', left: '10px', padding: '3px 10px', borderRadius: '9999px', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.3)', color: 'white', fontSize: '0.7rem', fontWeight: 700, fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {tour.category.replace(/_/g, ' ')}
                    </div>
                  )}
                </div>

                {/* Tour Info */}
                <div style={{ padding: '16px' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '6px', lineHeight: 1.3 }}>
                    {tour.name}
                  </h3>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                    <MapPin size={14} style={{ color: '#0ea5e9', flexShrink: 0 }} />
                    <p style={{ fontSize: '0.85rem', color: '#587089', fontFamily: FONT }}>{tour.destination || tour.destinationCountry}</p>
                  </div>

                  <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#587089', fontFamily: FONT }}>
                      <Clock size={13} style={{ color: '#0ea5e9' }} />{tour.durationDays || 5} days
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#587089', fontFamily: FONT }}>
                      <Users size={13} style={{ color: '#0ea5e9' }} />{tour.minParticipants || 1}–{tour.maxParticipants || 12}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '10px', borderTop: '1px solid #f1f5f9' }}>
                    <div>
                      <p style={{ fontSize: '0.7rem', color: '#94a3b8', fontFamily: FONT, fontWeight: 600, textTransform: 'uppercase', marginBottom: '1px' }}>From</p>
                      <p style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0369a1', fontFamily: FONT }}>${tour.price || 0}</p>
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); setSelectedTourForDetails(tour) }}
                      style={{ padding: '8px 16px', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 700, fontSize: '0.82rem', fontFamily: FONT, cursor: 'pointer', boxShadow: '0 3px 10px rgba(14,165,233,0.25)' }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {(!tours || tours.length === 0) && (
            <div className="rounded-2xl p-12 text-center" style={{ background: 'white', border: '2px dashed rgba(14,165,233,0.2)' }}>
              <Package className="w-12 h-12 text-sky-300 mx-auto mb-4" />
              <p style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>No tours available at this time</p>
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
          <div className="mb-8">
            <button
              onClick={() => {
                setSelectedTourForBooking(null)
                setActiveTab('browse')
              }}
              className="flex items-center gap-2 text-sky-600 hover:text-sky-700 font-bold transition-all"
              style={{ fontFamily: FONT }}
            >
              <ArrowLeft size={20} />
              Back to Tours
            </button>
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
