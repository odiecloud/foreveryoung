import React, { useState, useMemo } from 'react'
import { useAllReviews, useUpdateReviewStatus, useDeleteReview, useTours } from '../../hooks/useConvex'

const FONT = "'Inter', system-ui, -apple-system, sans-serif"

const StarRow = ({ rating }) => (
  <span style={{ display: 'inline-flex', gap: '2px' }}>
    {[...Array(5)].map((_, i) => (
      <span key={i} style={{ color: i < rating ? '#f59e0b' : '#e2e8f0', fontSize: '14px' }}>★</span>
    ))}
  </span>
)

const STATUS_COLORS = {
  pending:  { bg: '#fef3c7', color: '#d97706', label: 'Pending' },
  approved: { bg: '#dcfce7', color: '#16a34a', label: 'Approved' },
  rejected: { bg: '#fee2e2', color: '#dc2626', label: 'Rejected' },
}

const ReviewsManagement = () => {
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterTour, setFilterTour] = useState('all')
  const [search, setSearch] = useState('')

  const allReviews = useAllReviews()
  const tours = useTours() ?? []
  const updateStatus = useUpdateReviewStatus()
  const deleteReview = useDeleteReview()

  const toursMap = useMemo(() => {
    const m = {}
    tours.forEach(t => { m[t._id] = t.name })
    return m
  }, [tours])

  const filtered = useMemo(() => {
    let list = allReviews
    if (filterStatus !== 'all') list = list.filter(r => r.status === filterStatus)
    if (filterTour !== 'all') list = list.filter(r => r.tourId === filterTour)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(r =>
        r.customerName?.toLowerCase().includes(q) ||
        r.reviewText?.toLowerCase().includes(q) ||
        r.reviewTitle?.toLowerCase().includes(q)
      )
    }
    return list
  }, [allReviews, filterStatus, filterTour, search])

  const pendingCount = allReviews.filter(r => r.status === 'pending').length

  const handleStatus = async (id, status) => {
    await updateStatus({ id, status })
  }

  const handleDelete = async (id) => {
    if (window.confirm('Delete this review permanently?')) {
      await deleteReview({ id })
    }
  }

  return (
    <div style={{ fontFamily: FONT, padding: '24px', minHeight: '100vh', background: '#f8fafc' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0c1f32', margin: 0 }}>Tour Reviews</h1>
          {pendingCount > 0 && (
            <span style={{ background: '#dc2626', color: 'white', borderRadius: '9999px', padding: '2px 10px', fontSize: '0.75rem', fontWeight: 700 }}>
              {pendingCount} pending
            </span>
          )}
        </div>
        <p style={{ color: '#64748b', fontSize: '0.88rem', margin: 0 }}>Moderate traveller reviews before they appear on tour pages.</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <input
          placeholder="Search by name or content..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: '1 1 220px', padding: '8px 12px', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontFamily: FONT, fontSize: '0.88rem', outline: 'none', background: 'white' }}
        />
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ padding: '8px 12px', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontFamily: FONT, fontSize: '0.88rem', background: 'white', cursor: 'pointer' }}>
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
        <select value={filterTour} onChange={e => setFilterTour(e.target.value)} style={{ padding: '8px 12px', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontFamily: FONT, fontSize: '0.88rem', background: 'white', cursor: 'pointer', maxWidth: '240px' }}>
          <option value="all">All Tours</option>
          {tours.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
        </select>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {['pending', 'approved', 'rejected'].map(s => {
          const c = STATUS_COLORS[s]
          const count = allReviews.filter(r => r.status === s).length
          return (
            <div key={s} onClick={() => setFilterStatus(filterStatus === s ? 'all' : s)} style={{ padding: '12px 20px', background: filterStatus === s ? c.bg : 'white', border: `1.5px solid ${filterStatus === s ? c.color : '#e2e8f0'}`, borderRadius: '10px', cursor: 'pointer', minWidth: '110px', transition: 'all 0.15s' }}>
              <p style={{ fontSize: '1.5rem', fontWeight: 900, color: c.color, margin: '0 0 2px', lineHeight: 1 }}>{count}</p>
              <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0, fontWeight: 600 }}>{c.label}</p>
            </div>
          )
        })}
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '48px', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', color: '#94a3b8' }}>
          <p style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 4px' }}>No reviews found</p>
          <p style={{ fontSize: '0.85rem', margin: 0 }}>Try changing the filters</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filtered.map(r => {
            const sc = STATUS_COLORS[r.status] || STATUS_COLORS.pending
            const tourName = toursMap[r.tourId] || 'Unknown Tour'
            return (
              <div key={r._id} style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '18px 20px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, #0ea5e9, #0369a1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: '0.95rem', flexShrink: 0 }}>
                      {r.customerName?.charAt(0)?.toUpperCase() || '?'}
                    </div>
                    <div>
                      <p style={{ fontWeight: 700, color: '#0c1f32', margin: 0, fontSize: '0.92rem' }}>{r.customerName}</p>
                      {r.customerEmail && <p style={{ fontSize: '0.75rem', color: '#94a3b8', margin: 0 }}>{r.customerEmail}</p>}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <StarRow rating={r.rating} />
                    <span style={{ background: sc.bg, color: sc.color, padding: '3px 10px', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700 }}>{sc.label}</span>
                    {r.verifiedBooking && <span style={{ background: '#dcfce7', color: '#16a34a', padding: '3px 10px', borderRadius: '9999px', fontSize: '0.72rem', fontWeight: 700 }}>✓ Verified</span>}
                  </div>
                </div>

                <div style={{ marginBottom: '10px' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#0369a1', background: '#f0f9ff', padding: '2px 8px', borderRadius: '6px' }}>{tourName}</span>
                  {r.travelDate && <span style={{ fontSize: '0.72rem', color: '#94a3b8', marginLeft: '8px' }}>{new Date(r.travelDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>}
                </div>

                {r.reviewTitle && <p style={{ fontWeight: 700, color: '#0c1f32', fontSize: '0.9rem', margin: '0 0 4px' }}>{r.reviewTitle}</p>}
                {r.reviewText && <p style={{ color: '#374151', fontSize: '0.85rem', lineHeight: 1.65, margin: '0 0 14px' }}>{r.reviewText}</p>}

                {/* Action buttons */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {r.status !== 'approved' && (
                    <button onClick={() => handleStatus(r._id, 'approved')} style={{ padding: '6px 14px', background: '#dcfce7', color: '#16a34a', border: '1px solid #bbf7d0', borderRadius: '7px', fontWeight: 700, cursor: 'pointer', fontSize: '0.8rem', fontFamily: FONT }}>
                      ✓ Approve
                    </button>
                  )}
                  {r.status !== 'rejected' && (
                    <button onClick={() => handleStatus(r._id, 'rejected')} style={{ padding: '6px 14px', background: '#fee2e2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '7px', fontWeight: 700, cursor: 'pointer', fontSize: '0.8rem', fontFamily: FONT }}>
                      ✕ Reject
                    </button>
                  )}
                  {r.status === 'pending' && (
                    <button onClick={() => handleStatus(r._id, 'pending')} style={{ display: 'none' }} />
                  )}
                  <button onClick={() => handleDelete(r._id)} style={{ padding: '6px 14px', background: '#f8fafc', color: '#64748b', border: '1px solid #e2e8f0', borderRadius: '7px', fontWeight: 600, cursor: 'pointer', fontSize: '0.8rem', fontFamily: FONT, marginLeft: 'auto' }}>
                    Delete
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ReviewsManagement
