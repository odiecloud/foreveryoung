import React, { useState, useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { AuthContext } from '../../context/AuthContext'
import { useUserBookings, useTours, useCreateBooking, useUpdateBooking } from '../../hooks/useConvex'
import UserDashboardLayout from './UserDashboardLayout'
import UserSettings from './Settings'
import { MapPin, Users, DollarSign, CheckCircle, Clock, AlertCircle, Package, Star, Calendar, ArrowLeft } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const resolveImage = (imageUrl) => {
  if (!imageUrl || typeof imageUrl !== 'string') return null
  if (imageUrl.startsWith('data:')) return imageUrl
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) return imageUrl
  if (imageUrl.startsWith('/') && /\.(jpe?g|png|gif|webp|svg|avif)(\?.*)?$/i.test(imageUrl)) return imageUrl
  if (imageUrl.length > 100) {
    try {
      const head = atob(imageUrl.slice(0, 16))
      const mime = head.startsWith('\x89PNG') ? 'image/png' : head.startsWith('GIF8') ? 'image/gif' : 'image/jpeg'
      return `data:${mime};base64,${imageUrl}`
    } catch { return null }
  }
  return null
}

const UserDashboard = () => {
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)
  const [activeTab, setActiveTab] = useState('bookings')
  const userId = (() => {
    const stored = localStorage.getItem('fyt_userId')
    return stored && stored !== 'undefined' && stored !== 'null' ? stored : null
  })()
  const bookingsData = useUserBookings(userId)
  const bookings = Array.isArray(bookingsData) ? bookingsData : []
  const tours = useTours() ?? []
  const [bookingFilter, setBookingFilter] = useState('all')
  const [selectedTourForBooking, setSelectedTourForBooking] = useState(null)
  const [selectedTourForDetails, setSelectedTourForDetails] = useState(null)
  const [bookingFormData, setBookingFormData] = useState({
    participants: 1,
    travelDate: '',
    specialRequests: '',
  })
  const [bookingLoading, setBookingLoading] = useState(false)
  const [bookingError, setBookingError] = useState(null)
  const [selectedBookingForDetails, setSelectedBookingForDetails] = useState(null)
  const [editingBookingData, setEditingBookingData] = useState(null)

  // Redirect if not logged in
  useEffect(() => {
    if (!user && !userId) {
      navigate('/login', { replace: true })
    }
  }, [user, userId, navigate])

  // Filter bookings by status
  const filterBookings = () => {
    if (bookingFilter === 'all') return bookings
    return bookings.filter((b) => b.status === bookingFilter)
  }

  const createBooking = useCreateBooking()
  const updateBooking = useUpdateBooking()

  const handleViewTourDetails = (tour) => {
    setSelectedTourForDetails(tour)
  }

  const handleBookNow = (tour) => {
    setSelectedTourForDetails(null)
    setSelectedTourForBooking(tour)
    setActiveTab('booking')
  }

  const handleBookingFormChange = (e) => {
    const { name, value } = e.target
    if (name === 'participants') {
      setBookingFormData((prev) => ({ ...prev, [name]: parseInt(value) || 1 }))
    } else {
      setBookingFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const calculateTotal = () => {
    if (!selectedTourForBooking) return 0
    return (selectedTourForBooking.price || 0) * bookingFormData.participants
  }

  const handleBookingSubmit = async (e) => {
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

      toast.success('🎉 Booking confirmed!')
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
  }

  const getStatusColor = (status) => {
    const colors = {
      pending: { bg: '#fef3c7', text: '#b45309', icon: Clock },
      confirmed: { bg: '#dcfce7', text: '#16a34a', icon: CheckCircle },
      completed: { bg: '#d1f4ff', text: '#0369a1', icon: CheckCircle },
      cancelled: { bg: '#fee2e2', text: '#dc2626', icon: AlertCircle },
    }
    return colors[status] || colors.pending
  }

  const filteredBookings = filterBookings()

  return (
    <UserDashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {/* BOOKINGS TAB */}
      {activeTab === 'bookings' && (
        <div>
          {/*Top Section*/}
          <div className="flex justify-between items-start mb-12">
            <div>
              <h1 style={{ fontSize: '1.7rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, marginBottom: '4px' }}>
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
          <div className="mb-12">
            <h1 style={{ fontSize: '1.7rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, marginBottom: '4px' }}>
              Browse Tours
            </h1>
            <p style={{ fontSize: '1rem', color: '#587089', fontFamily: FONT }}>
              Book your next adventure
            </p>
          </div>

          {/* Tours Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {tours && tours.map((tour) => (
              <div
                key={tour._id}
                className="rounded-2xl overflow-hidden hover:shadow-xl transition-all"
                style={{
                  background: 'white',
                  border: '1px solid rgba(14, 165, 233, 0.1)',
                  boxShadow: '0 4px 12px rgba(14, 165, 233, 0.05)',
                }}
              >
                {/* Tour Image */}
                {tour.imageUrl && (
                  <div style={{ width: '100%', height: '200px', overflow: 'hidden', background: '#e0f2fe' }}>
                    <img
                      src={resolveImage(tour.imageUrl)}
                      alt={tour.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={e => { e.currentTarget.style.display = 'none' }}
                    />
                  </div>
                )}

                {/* Tour Info */}
                <div style={{ padding: '16px' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0c1f32', fontFamily: FONT, marginBottom: '8px' }}>
                    {tour.name}
                  </h3>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <MapPin size={16} style={{ color: '#0ea5e9' }} />
                    <p style={{ fontSize: '0.9rem', color: '#587089', fontFamily: FONT }}>
                      {tour.destination}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', fontSize: '0.85rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#587089', fontFamily: FONT }}>
                      <Clock size={14} />
                      {tour.durationDays || 5} Days
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#587089', fontFamily: FONT }}>
                      <Users size={14} />
                      {tour.minParticipants || 2}-{tour.maxParticipants || 12}
                    </div>
                  </div>

                  {/* Price */}
                  <div style={{ marginBottom: '16px', borderTop: '1px solid #e0f2fe', paddingTop: '12px' }}>
                    <p style={{ fontSize: '0.75rem', color: '#999', fontFamily: FONT, fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase' }}>
                      Price per Person
                    </p>
                    <p style={{ fontSize: '1.3rem', fontWeight: 900, color: '#0369a1', fontFamily: FONT }}>
                      ${tour.price || 0}
                    </p>
                  </div>

                  {/* View Details Button */}
                  <button
                    onClick={() => handleViewTourDetails(tour)}
                    className="w-full rounded-xl text-white font-bold py-3 transition-all hover:shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                      boxShadow: '0 4px 15px rgba(14, 165, 233, 0.2)',
                      fontFamily: FONT,
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {(!tours || tours.length === 0) && (
            <div
              className="rounded-2xl p-12 text-center"
              style={{
                background: 'white',
                border: '2px dashed rgba(14, 165, 233, 0.2)',
              }}
            >
              <Package className="w-12 h-12 text-sky-300 mx-auto mb-4" />
              <p style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                No tours available at this time
              </p>
            </div>
          )}

          {/* Tour Details Modal */}
          {selectedTourForDetails && (
            <div
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1000,
                padding: '16px',
              }}
              onClick={() => setSelectedTourForDetails(null)}
            >
              <div
                style={{
                  background: 'white',
                  borderRadius: '24px',
                  maxWidth: '600px',
                  width: '100%',
                  maxHeight: '85vh',
                  overflow: 'auto',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <div style={{ position: 'sticky', top: 0, background: 'white', padding: '16px 24px', borderBottom: '1px solid #e0f2fe', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 1001 }}>
                  <h2 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT }}>
                    Tour Details
                  </h2>
                  <button
                    onClick={() => setSelectedTourForDetails(null)}
                    style={{
                      background: '#e0f2fe',
                      border: 'none',
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '24px',
                      color: '#0369a1',
                    }}
                  >
                    ×
                  </button>
                </div>

                {/* Modal Content */}
                <div style={{ padding: '24px' }}>
                  {/* Tour Image */}
                  {selectedTourForDetails.imageUrl && (
                    <div style={{ width: '100%', height: '250px', overflow: 'hidden', borderRadius: '16px', marginBottom: '20px', background: '#e0f2fe' }}>
                      <img
                        src={resolveImage(selectedTourForDetails.imageUrl)}
                        alt={selectedTourForDetails.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={e => { e.currentTarget.style.display = 'none' }}
                      />
                    </div>
                  )}

                  {/* Tour Title */}
                  <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT, marginBottom: '8px' }}>
                    {selectedTourForDetails.name}
                  </h3>

                  {/* Destination */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                    <MapPin size={20} style={{ color: '#0ea5e9' }} />
                    <p style={{ fontSize: '1rem', color: '#587089', fontFamily: FONT, fontWeight: 600 }}>
                      {selectedTourForDetails.destination}
                    </p>
                  </div>

                  {/* Tour Quick Info */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px', padding: '16px', background: '#f0f9ff', borderRadius: '12px' }}>
                    <div>
                      <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase' }}>
                        Duration
                      </p>
                      <p style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                        {selectedTourForDetails.durationDays || 5} Days
                      </p>
                    </div>
                    <div>
                      <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase' }}>
                        Group Size
                      </p>
                      <p style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0c1f32', fontFamily: FONT }}>
                        {selectedTourForDetails.minParticipants || 2}-{selectedTourForDetails.maxParticipants || 12} people
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  {(selectedTourForDetails.description || selectedTourForDetails.longDescription || selectedTourForDetails.detailedDescription) && (
                    <div style={{ marginBottom: '24px' }}>
                      <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase' }}>
                        About This Tour
                      </p>
                      <p style={{ fontSize: '0.95rem', color: '#0c1f32', fontFamily: FONT, lineHeight: '1.6' }}>
                        {selectedTourForDetails.longDescription || selectedTourForDetails.detailedDescription || selectedTourForDetails.description}
                      </p>
                    </div>
                  )}

                  {/* Highlights */}
                  {selectedTourForDetails.highlights && (
                    <div style={{ marginBottom: '24px' }}>
                      <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase' }}>
                        Highlights
                      </p>
                      <ul style={{ listStyle: 'none', padding: 0 }}>
                        {(typeof selectedTourForDetails.highlights === 'string' 
                          ? selectedTourForDetails.highlights.split('\n').filter(h => h.trim())
                          : selectedTourForDetails.highlights
                        ).map((highlight, idx) => (
                          <li key={idx} style={{ fontSize: '0.9rem', color: '#0c1f32', fontFamily: FONT, marginBottom: '6px', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                            <span style={{ color: '#0ea5e9', fontWeight: 700, marginTop: '2px' }}>✓</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Category and Duration Info */}
                  {(selectedTourForDetails.category || selectedTourForDetails.duration) && (
                    <div style={{ marginBottom: '24px', padding: '16px', background: '#f0f9ff', borderRadius: '12px' }}>
                      {selectedTourForDetails.category && (
                        <div style={{ marginBottom: '12px' }}>
                          <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, textTransform: 'uppercase' }}>
                            Tour Type
                          </p>
                          <p style={{ fontSize: '0.95rem', color: '#0c1f32', fontFamily: FONT, textTransform: 'capitalize' }}>
                            {selectedTourForDetails.category.replace(/_/g, ' ')}
                          </p>
                        </div>
                      )}
                      {selectedTourForDetails.duration && (
                        <div>
                          <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, textTransform: 'uppercase' }}>
                            Duration Details
                          </p>
                          <p style={{ fontSize: '0.95rem', color: '#0c1f32', fontFamily: FONT }}>
                            {selectedTourForDetails.duration}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Inclusions */}
                  {selectedTourForDetails.inclusions && (
                    <div style={{ marginBottom: '24px' }}>
                      <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase' }}>
                        What's Included
                      </p>
                      <ul style={{ listStyle: 'none', padding: 0 }}>
                        {(typeof selectedTourForDetails.inclusions === 'string'
                          ? selectedTourForDetails.inclusions.split('\n').filter(i => i.trim())
                          : selectedTourForDetails.inclusions
                        ).map((inclusion, idx) => (
                          <li key={idx} style={{ fontSize: '0.9rem', color: '#0c1f32', fontFamily: FONT, marginBottom: '4px', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                            <span style={{ color: '#16a34a', fontWeight: 700, marginTop: '2px' }}>+</span>
                            {inclusion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Exclusions */}
                  {selectedTourForDetails.exclusions && (
                    <div style={{ marginBottom: '24px' }}>
                      <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase' }}>
                        What's Not Included
                      </p>
                      <ul style={{ listStyle: 'none', padding: 0 }}>
                        {(typeof selectedTourForDetails.exclusions === 'string'
                          ? selectedTourForDetails.exclusions.split('\n').filter(e => e.trim())
                          : selectedTourForDetails.exclusions
                        ).map((exclusion, idx) => (
                          <li key={idx} style={{ fontSize: '0.9rem', color: '#0c1f32', fontFamily: FONT, marginBottom: '4px', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                            <span style={{ color: '#dc2626', fontWeight: 700, marginTop: '2px' }}>–</span>
                            {exclusion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Additional Info */}
                  <div style={{ marginBottom: '24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    {selectedTourForDetails.difficultyLevel && (
                      <div style={{ padding: '12px', background: '#f0f9ff', borderRadius: '12px' }}>
                        <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase' }}>
                          Difficulty Level
                        </p>
                        <p style={{ fontSize: '0.95rem', color: '#0c1f32', fontFamily: FONT, textTransform: 'capitalize' }}>
                          {selectedTourForDetails.difficultyLevel}
                        </p>
                      </div>
                    )}
                    {selectedTourForDetails.minAge && (
                      <div style={{ padding: '12px', background: '#f0f9ff', borderRadius: '12px' }}>
                        <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, marginBottom: '4px', textTransform: 'uppercase' }}>
                          Minimum Age
                        </p>
                        <p style={{ fontSize: '0.95rem', color: '#0c1f32', fontFamily: FONT }}>
                          {selectedTourForDetails.minAge} years
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Meeting Point & Times */}
                  {(selectedTourForDetails.meetingPoint || selectedTourForDetails.departureTime || selectedTourForDetails.returnTime) && (
                    <div style={{ marginBottom: '24px', padding: '16px', background: '#f0f9ff', borderRadius: '12px' }}>
                      {selectedTourForDetails.meetingPoint && (
                        <div style={{ marginBottom: '12px' }}>
                          <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, textTransform: 'uppercase' }}>
                            Meeting Point
                          </p>
                          <p style={{ fontSize: '0.95rem', color: '#0c1f32', fontFamily: FONT }}>
                            {selectedTourForDetails.meetingPoint}
                          </p>
                        </div>
                      )}
                      {selectedTourForDetails.departureTime && (
                        <div style={{ marginBottom: '12px' }}>
                          <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, textTransform: 'uppercase' }}>
                            Departure Time
                          </p>
                          <p style={{ fontSize: '0.95rem', color: '#0c1f32', fontFamily: FONT }}>
                            {selectedTourForDetails.departureTime}
                          </p>
                        </div>
                      )}
                      {selectedTourForDetails.returnTime && (
                        <div>
                          <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, textTransform: 'uppercase' }}>
                            Return Time
                          </p>
                          <p style={{ fontSize: '0.95rem', color: '#0c1f32', fontFamily: FONT }}>
                            {selectedTourForDetails.returnTime}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Requirements */}
                  {selectedTourForDetails.requirements && (
                    <div style={{ marginBottom: '24px' }}>
                      <p style={{ fontSize: '0.8rem', color: '#587089', fontFamily: FONT, fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase' }}>
                        Requirements
                      </p>
                      <p style={{ fontSize: '0.95rem', color: '#0c1f32', fontFamily: FONT, lineHeight: '1.6' }}>
                        {selectedTourForDetails.requirements}
                      </p>
                    </div>
                  )}

                  {/* Price Section */}
                  <div style={{ padding: '20px', background: '#f0f9ff', borderRadius: '16px', marginBottom: '24px', borderLeft: '4px solid #0ea5e9' }}>
                    <p style={{ fontSize: '0.85rem', color: '#587089', fontFamily: FONT, fontWeight: 600, marginBottom: '8px', textTransform: 'uppercase' }}>
                      Price Per Person
                    </p>
                    <p style={{ fontSize: '2rem', fontWeight: 900, color: '#0369a1', fontFamily: FONT }}>
                      ${selectedTourForDetails.price || 0}
                    </p>
                  </div>

                  {/* Book This Tour Button */}
                  <button
                    onClick={() => handleBookNow(selectedTourForDetails)}
                    style={{
                      width: '100%',
                      padding: '16px 24px',
                      background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '1.1rem',
                      fontWeight: 900,
                      fontFamily: FONT,
                      cursor: 'pointer',
                      boxShadow: '0 4px 15px rgba(14, 165, 233, 0.3)',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)'
                      e.currentTarget.style.boxShadow = '0 6px 20px rgba(14, 165, 233, 0.4)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = '0 4px 15px rgba(14, 165, 233, 0.3)'
                    }}
                  >
                    Book This Tour
                  </button>
                </div>
              </div>
            </div>
          )}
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
                      After submission, an admin will review your booking and send you confirmation details.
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
