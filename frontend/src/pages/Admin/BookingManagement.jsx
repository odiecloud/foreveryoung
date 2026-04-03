import React, { useState } from 'react'
import { useBookings, useUpdateBooking } from '../../hooks/useConvex'
import { toast } from 'react-toastify'
import { CheckCircle, Clock, XCircle, Eye } from 'lucide-react'

const BookingManagement = () => {
  const bookings = useBookings() ?? []
  const updateBooking = useUpdateBooking()
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [filter, setFilter] = useState('all')

  const filteredBookings = filter === 'all' 
    ? bookings 
    : bookings.filter(b => b.status === filter)

  const statuses = [
    { value: 'pending', label: 'Pending', color: '#fef3c7', textColor: '#92400e' },
    { value: 'confirmed', label: 'Confirmed', color: '#d1fae5', textColor: '#065f46' },
    { value: 'completed', label: 'Completed', color: '#c7d2fe', textColor: '#3730a3' },
    { value: 'cancelled', label: 'Cancelled', color: '#fee2e2', textColor: '#991b1b' },
  ]

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      await updateBooking({ id: bookingId, status: newStatus })
      setSelectedBooking(null)
      const statusLabels = {
        pending: 'Pending',
        confirmed: 'Confirmed',
        completed: 'Completed',
        cancelled: 'Cancelled'
      }
      toast.success(`Booking status updated to ${statusLabels[newStatus]}! ✅`, { position: 'top-right' })
    } catch (error) {
      console.error('Error updating booking:', error)
      toast.error('Error updating booking status: ' + error.message, { position: 'top-right' })
    }
  }

  return (
    <div>
      <h1 style={{
        fontSize: '2rem',
        fontWeight: 900,
        color: '#0c1f32',
        marginBottom: '32px',
        fontFamily: 'Inter, sans-serif'
      }}>
        Booking Management
      </h1>

      {/* FILTER BUTTONS */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <button
          onClick={() => setFilter('all')}
          style={{
            padding: '10px 16px',
            background: filter === 'all' ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : '#e0f2fe',
            color: filter === 'all' ? 'white' : '#0369a1',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '0.9rem',
            fontFamily: 'Inter, sans-serif',
            transition: 'all 0.3s ease'
          }}
        >
          All ({bookings.length})
        </button>
        {statuses.map(status => {
          const count = bookings.filter(b => b.status === status.value).length
          return (
            <button
              key={status.value}
              onClick={() => setFilter(status.value)}
              style={{
                padding: '10px 16px',
                background: filter === status.value ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : '#e0f2fe',
                color: filter === status.value ? 'white' : '#0369a1',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.9rem',
                fontFamily: 'Inter, sans-serif',
                transition: 'all 0.3s ease'
              }}
            >
              {status.label} ({count})
            </button>
          )
        })}
      </div>

      {/* BOOKINGS TABLE */}
      <div style={{
        background: 'white',
        padding: '24px',
        borderRadius: '12px',
        border: '2px solid rgba(14, 165, 233, 0.15)',
        boxShadow: '0 4px 15px rgba(14, 165, 233, 0.08)'
      }}>
        {filteredBookings.length > 0 ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontFamily: 'Inter, sans-serif'
            }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(14, 165, 233, 0.15)' }}>
                  <th style={{ textAlign: 'left', padding: '12px', color: '#587089', fontWeight: 600, fontSize: '0.875rem' }}>Booking ID</th>
                  <th style={{ textAlign: 'left', padding: '12px', color: '#587089', fontWeight: 600, fontSize: '0.875rem' }}>Guest Name</th>
                  <th style={{ textAlign: 'left', padding: '12px', color: '#587089', fontWeight: 600, fontSize: '0.875rem' }}>Tour</th>
                  <th style={{ textAlign: 'left', padding: '12px', color: '#587089', fontWeight: 600, fontSize: '0.875rem' }}>Date</th>
                  <th style={{ textAlign: 'left', padding: '12px', color: '#587089', fontWeight: 600, fontSize: '0.875rem' }}>Participants</th>
                  <th style={{ textAlign: 'left', padding: '12px', color: '#587089', fontWeight: 600, fontSize: '0.875rem' }}>Price</th>
                  <th style={{ textAlign: 'left', padding: '12px', color: '#587089', fontWeight: 600, fontSize: '0.875rem' }}>Status</th>
                  <th style={{ textAlign: 'center', padding: '12px', color: '#587089', fontWeight: 600, fontSize: '0.875rem' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBookings.map(booking => {
                  const statusInfo = statuses.find(s => s.value === booking.status)
                  return (
                    <tr key={booking._id} style={{ borderBottom: '1px solid rgba(14, 165, 233, 0.1)' }}>
                      <td style={{ padding: '12px', color: '#0369a1', fontSize: '0.85rem', fontWeight: 600 }}>{booking._id?.slice(-8)}</td>
                      <td style={{ padding: '12px', color: '#0c1f32', fontSize: '0.9rem', fontWeight: 500 }}>{booking.guestName || 'N/A'}</td>
                      <td style={{ padding: '12px', color: '#587089', fontSize: '0.9rem' }}>{booking.tourName || 'N/A'}</td>
                      <td style={{ padding: '12px', color: '#587089', fontSize: '0.9rem' }}>
                        {booking.bookingDate ? new Date(booking.bookingDate).toLocaleDateString() : 'N/A'}
                      </td>
                      <td style={{ padding: '12px', color: '#0c1f32', fontSize: '0.9rem', fontWeight: 600 }}>{booking.participants || 0}</td>
                      <td style={{ padding: '12px', color: '#0c1f32', fontSize: '0.9rem', fontWeight: 600 }}>${booking.totalPrice || 0}</td>
                      <td style={{ padding: '12px' }}>
                        <span style={{
                          display: 'inline-block',
                          padding: '4px 12px',
                          borderRadius: '6px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          background: statusInfo?.color,
                          color: statusInfo?.textColor
                        }}>
                          {booking.status}
                        </span>
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        <button
                          onClick={() => setSelectedBooking(booking)}
                          style={{
                            padding: '6px 10px',
                            background: '#e0f2fe',
                            color: '#0369a1',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '0.85rem',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          <Eye className="w-4 h-4" style={{ display: 'inline-block' }} />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ color: '#587089', textAlign: 'center', padding: '24px' }}>No bookings found.</p>
        )}
      </div>

      {/* BOOKING DETAIL MODAL */}
      {selectedBooking && (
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
            borderRadius: '12px',
            padding: '32px',
            maxWidth: '500px',
            width: '90%',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: 900,
              color: '#0c1f32',
              marginBottom: '20px',
              fontFamily: 'Inter, sans-serif'
            }}>
              Booking Details
            </h2>

            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '0.875rem', color: '#587089', marginBottom: '4px' }}>Booking ID</p>
              <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#0c1f32' }}>{selectedBooking._id}</p>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '0.875rem', color: '#587089', marginBottom: '4px' }}>Guest Name</p>
              <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#0c1f32' }}>{selectedBooking.guestName}</p>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '0.875rem', color: '#587089', marginBottom: '4px' }}>Tour</p>
              <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#0c1f32' }}>{selectedBooking.tourName}</p>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '0.875rem', color: '#587089', marginBottom: '4px' }}>Participants</p>
              <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#0c1f32' }}>{selectedBooking.participants}</p>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '0.875rem', color: '#587089', marginBottom: '4px' }}>Total Price</p>
              <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#0c1f32' }}>${selectedBooking.totalPrice}</p>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <p style={{ fontSize: '0.875rem', color: '#587089', marginBottom: '8px' }}>Change Status</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {statuses.map(status => (
                  <button
                    key={status.value}
                    onClick={() => handleStatusChange(selectedBooking._id, status.value)}
                    style={{
                      padding: '8px 12px',
                      background: selectedBooking.status === status.value ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : '#f0f9ff',
                      color: selectedBooking.status === status.value ? 'white' : '#0369a1',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontWeight: 600,
                      fontSize: '0.85rem',
                      fontFamily: 'Inter, sans-serif',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {status.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedBooking(null)}
              style={{
                width: '100%',
                padding: '10px 16px',
                background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.9rem',
                fontFamily: 'Inter, sans-serif'
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default BookingManagement
