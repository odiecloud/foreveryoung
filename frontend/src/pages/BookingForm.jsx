import React, { useState, useContext, useEffect } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { AuthContext } from '../context/AuthContext'
import { useTourById, useCreateBooking } from '../hooks/useConvex'
import { MapPin, Calendar, Users, DollarSign, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react'

const BookingForm = () => {
  const navigate = useNavigate()
  const { tourId } = useParams()
  const [searchParams] = useSearchParams()
  const { user } = useContext(AuthContext)
  const tour = useTourById(tourId)
  const createBooking = useCreateBooking()

  const [formData, setFormData] = useState({
    participants: parseInt(searchParams.get('participants')) || 1,
    travelDate: searchParams.get('date') || '',
    specialRequests: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate(`/login?redirect=/booking/${tourId}`)
    }
  }, [user, tourId, navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const calculateTotal = () => {
    if (!tour) return 0
    return (tour.price || 0) * formData.participants
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!formData.travelDate) {
      const msg = 'Please select a travel date'
      setError(msg)
      toast.warning(msg, { position: 'top-right' })
      return
    }

    setLoading(true)

    try {
      const travelDate = new Date(formData.travelDate).getTime()
      const bookingId = await createBooking({
        tourId: tourId,
        customerName: `${user.firstName} ${user.lastName}`,
        customerEmail: user.email,
        travelDate: travelDate,
        participants: formData.participants,
        totalAmount: calculateTotal(),
        userId: user._id || user.id,
        specialRequests: formData.specialRequests,
      })

      setSuccess(true)
      toast.success('Booking confirmed! Redirecting to dashboard...', { position: 'top-right' })
      setTimeout(() => {
        navigate('/dashboard')
      }, 2000)
    } catch (err) {
      const errorMsg = err.message || 'Booking failed. Please try again.'
      setError(errorMsg)
      toast.error(errorMsg, { position: 'top-right' })
    } finally {
      setLoading(false)
    }
  }

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p style={{ fontFamily: 'Inter, sans-serif' }}>Loading tour details...</p>
      </div>
    )
  }

  const total = calculateTotal()

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', paddingTop: '120px', paddingBottom: '60px' }}>
      <div className="max-w-4xl mx-auto px-6">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 text-sky-600 hover:text-sky-700 font-bold" style={{ fontFamily: 'Inter, sans-serif' }}
        >
          ← Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div
              className="rounded-3xl p-8"
              style={{
                background: 'white',
                border: '1px solid rgba(14, 165, 233, 0.1)',
                boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)',
              }}
            >
              <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0c1f32', fontFamily: 'Inter, sans-serif', marginBottom: '24px' }}>
                Complete Your Booking
              </h2>

              {error && (
                <div className="mb-6 p-4 rounded-xl flex items-start gap-3" style={{ background: '#fee2e2', border: '1px solid #fca5a5' }}>
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p style={{ color: '#dc2626', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' }}>{error}</p>
                </div>
              )}

              {success && (
                <div className="mb-6 p-4 rounded-xl flex items-start gap-3" style={{ background: '#dcfce7', border: '1px solid #86efac' }}>
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p style={{ color: '#16a34a', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' }}>Booking submitted! Redirecting to dashboard...</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Participants */}
                <div>
                  <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', fontWeight: 700, color: '#0c1f32', fontFamily: 'Inter, sans-serif' }}>
                    Number of Participants *
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 w-5 h-5 text-sky-400" />
                    <input
                      type="number"
                      name="participants"
                      value={formData.participants}
                      onChange={handleChange}
                      min="1"
                      max="20"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2"
                      style={{ borderColor: '#e0f2fe', fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>
                </div>

                {/* Travel Date */}
                <div>
                  <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', fontWeight: 700, color: '#0c1f32', fontFamily: 'Inter, sans-serif' }}>
                    Preferred Travel Date *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 w-5 h-5 text-sky-400" />
                    <input
                      type="date"
                      name="travelDate"
                      value={formData.travelDate}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-2"
                      style={{ borderColor: '#e0f2fe', fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.85rem', fontWeight: 700, color: '#0c1f32', fontFamily: 'Inter, sans-serif' }}>
                    Special Requests (Optional)
                  </label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    placeholder="Any special requirements or preferences..."
                    rows="4"
                    className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2"
                    style={{ borderColor: '#e0f2fe', fontFamily: 'Inter, sans-serif', resize: 'none' }}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl text-white font-bold text-lg transition-all hover:shadow-lg disabled:opacity-50"
                  style={{
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                    boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)',
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {loading ? 'Processing...' : 'Submit Booking Request'}
                </button>
              </form>
            </div>
          </div>

          {/* Summary */}
          <div>
            <div
              className="rounded-3xl p-6 sticky top-32"
              style={{
                background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                border: '2px solid rgba(14, 165, 233, 0.2)',
              }}
            >
              <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0c1f32', fontFamily: 'Inter, sans-serif', marginBottom: '16px', textTransform: 'uppercase' }}>
                Booking Summary
              </h3>

              <div className="space-y-4">
                {/* Tour */}
                <div className="pb-4 border-b" style={{ borderColor: 'rgba(14, 165, 233, 0.2)' }}>
                  <p style={{ fontSize: '0.8rem', color: '#999', fontFamily: 'Inter, sans-serif', marginBottom: '2px' }}>Tour</p>
                  <p style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', fontFamily: 'Inter, sans-serif' }}>{tour.name}</p>
                </div>

                {/* Participants */}
                <div className="pb-4 border-b" style={{ borderColor: 'rgba(14, 165, 233, 0.2)' }}>
                  <p style={{ fontSize: '0.8rem', color: '#999', fontFamily: 'Inter, sans-serif', marginBottom: '2px' }}>Participants</p>
                  <p style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', fontFamily: 'Inter, sans-serif' }}>{formData.participants} person{formData.participants > 1 ? 's' : ''}</p>
                </div>

                {/* Price */}
                <div className="pb-4 border-b" style={{ borderColor: 'rgba(14, 165, 233, 0.2)' }}>
                  <p style={{ fontSize: '0.8rem', color: '#999', fontFamily: 'Inter, sans-serif', marginBottom: '2px' }}>Price per Person</p>
                  <p style={{ fontSize: '1rem', fontWeight: 700, color: '#0369a1', fontFamily: 'Inter, sans-serif' }}>${tour.price}</p>
                </div>

                {/* Total */}
                <div className="pt-4">
                  <div className="flex justify-between items-center">
                    <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#587089', fontFamily: 'Inter, sans-serif' }}>Total Amount</p>
                    <p style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0369a1', fontFamily: 'Inter, sans-serif' }}>
                      ${total}
                    </p>
                  </div>
                </div>

                <div
                  className="mt-6 p-4 rounded-xl"
                  style={{ background: 'rgba(14, 165, 233, 0.1)', border: '1px solid rgba(14, 165, 233, 0.2)' }}
                >
                  <p style={{ fontSize: '0.8rem', color: '#0369a1', fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>
                    ℹ After submission, an admin will review your booking and send you confirmation details.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookingForm
