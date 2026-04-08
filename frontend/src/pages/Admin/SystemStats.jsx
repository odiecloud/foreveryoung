import React, { useMemo, memo } from 'react'
import { useTours, useUsers, useCountries, useRegions, useRecentBlogPosts } from '../../hooks/useConvex'
import { TrendingUp, Users, Package, Calendar, BookOpen } from 'lucide-react'

const SystemStats = memo(({ bookings }) => {
  const toursRaw = useTours('active') ?? []
  const usersRaw = useUsers() ?? []
  const countriesRaw = useCountries('active') ?? []
  const regionsRaw = useRegions('active') ?? []
  const blogsRaw = useRecentBlogPosts(100) ?? []

  // Memoize the data to prevent unnecessary recalculations
  const tours = useMemo(() => toursRaw, [toursRaw])
  const users = useMemo(() => usersRaw, [usersRaw])
  const countries = useMemo(() => countriesRaw, [countriesRaw])
  const regions = useMemo(() => regionsRaw, [regionsRaw])
  const blogs = useMemo(() => blogsRaw, [blogsRaw])

  const stats = [
    { icon: Package, label: 'Total Tours', value: tours.length, color: '#0ea5e9' },
    { icon: Users, label: 'Total Users', value: users.length, color: '#10b981' },
    { icon: Calendar, label: 'Total Bookings', value: bookings.length, color: '#f59e0b' },
    { icon: BookOpen, label: 'Blog Posts', value: blogs.length, color: '#ec4899' },
    { icon: TrendingUp, label: 'Destinations', value: countries.length, color: '#8b5cf6' },
  ]

  return (
    <div>
      <h1 style={{
        fontSize: '2rem',
        fontWeight: 900,
        color: '#0c1f32',
        marginBottom: '32px',
        fontFamily: 'Inter, sans-serif'
      }}>
        Dashboard
      </h1>

      {/* STATS GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <div
              key={i}
              style={{
                background: 'white',
                padding: '24px',
                borderRadius: '12px',
                border: '2px solid rgba(14, 165, 233, 0.15)',
                boxShadow: '0 4px 15px rgba(14, 165, 233, 0.08)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(14, 165, 233, 0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(14, 165, 233, 0.08)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <p style={{ color: '#587089', fontSize: '0.95rem', fontWeight: 500, fontFamily: 'Inter, sans-serif' }}>
                  {stat.label}
                </p>
                <div style={{
                  padding: '8px',
                  background: `${stat.color}15`,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
              </div>
              <h3 style={{
                fontSize: '2.5rem',
                fontWeight: 900,
                color: '#0c1f32',
                fontFamily: 'Inter, sans-serif'
              }}>
                {stat.value}
              </h3>
            </div>
          )
        })}
      </div>

      {/* RECENT BOOKINGS */}
      <div style={{
        background: 'white',
        padding: '24px',
        borderRadius: '12px',
        border: '2px solid rgba(14, 165, 233, 0.15)',
        boxShadow: '0 4px 15px rgba(14, 165, 233, 0.08)'
      }}>
        <h2 style={{
          fontSize: '1.25rem',
          fontWeight: 800,
          color: '#0c1f32',
          marginBottom: '16px',
          fontFamily: 'Inter, sans-serif'
        }}>
          Recent Bookings
        </h2>
        {bookings.length > 0 ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontFamily: 'Inter, sans-serif'
            }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(14, 165, 233, 0.15)' }}>
                  <th style={{ textAlign: 'left', padding: '12px', color: '#587089', fontWeight: 600, fontSize: '0.875rem' }}>Booking ID</th>
                  <th style={{ textAlign: 'left', padding: '12px', color: '#587089', fontWeight: 600, fontSize: '0.875rem' }}>Status</th>
                  <th style={{ textAlign: 'left', padding: '12px', color: '#587089', fontWeight: 600, fontSize: '0.875rem' }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {bookings.slice(0, 5).map(booking => (
                  <tr key={booking._id} style={{ borderBottom: '1px solid rgba(14, 165, 233, 0.1)' }}>
                    <td style={{ padding: '12px', color: '#0c1f32', fontSize: '0.9rem' }}>{booking._id?.slice(-8)}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        display: 'inline-block',
                        padding: '4px 12px',
                        borderRadius: '6px',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        background: booking.status === 'confirmed' ? '#d1fae5' : '#fef3c7',
                        color: booking.status === 'confirmed' ? '#065f46' : '#92400e'
                      }}>
                        {booking.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px', color: '#587089', fontSize: '0.9rem' }}>
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ color: '#587089', textAlign: 'center', padding: '24px' }}>No bookings yet</p>
        )}
      </div>
    </div>
  )
})

SystemStats.displayName = 'SystemStats'

export default SystemStats
