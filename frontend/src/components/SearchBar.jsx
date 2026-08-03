import React, { useState } from 'react'
import { Search, MapPin, Compass, Briefcase, Calendar } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const SearchBar = () => {
  const navigate = useNavigate()
  const [filters, setFilters] = useState({
    destination: '',
    experience: '',
    opportunity: '',
    event: ''
  })

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (filters.destination) params.append('country', filters.destination)
    if (filters.experience) params.append('category', filters.experience)
    navigate(`/tours/all?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSearch} style={{
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderRadius: '20px',
      padding: '24px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
      border: '2px solid rgba(255, 255, 255, 0.3)'
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', marginBottom: '16px' }}>
        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 600, color: '#0c1f32', marginBottom: '6px', fontFamily: 'Inter, sans-serif' }}>
            <MapPin size={14} /> Destination
          </label>
          <select
            value={filters.destination}
            onChange={(e) => setFilters({...filters, destination: e.target.value})}
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: '10px',
              border: '2px solid #e5e7eb',
              fontSize: '0.9rem',
              fontFamily: 'Inter, sans-serif',
              background: 'white'
            }}
          >
            <option value="">All Destinations</option>
            <option value="RW">Rwanda</option>
            <option value="KE">Kenya</option>
            <option value="TZ">Tanzania</option>
            <option value="GH">Ghana</option>
            <option value="MA">Morocco</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 600, color: '#0c1f32', marginBottom: '6px', fontFamily: 'Inter, sans-serif' }}>
            <Compass size={14} /> Experience
          </label>
          <select
            value={filters.experience}
            onChange={(e) => setFilters({...filters, experience: e.target.value})}
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: '10px',
              border: '2px solid #e5e7eb',
              fontSize: '0.9rem',
              fontFamily: 'Inter, sans-serif',
              background: 'white'
            }}
          >
            <option value="">All Experiences</option>
            <option value="adventure_tours">Adventure</option>
            <option value="cultural_tours">Culture</option>
            <option value="agro_tours">Agro</option>
            <option value="city_break_tours">City Breaks</option>
            <option value="conference_tours">Conferences</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 600, color: '#0c1f32', marginBottom: '6px', fontFamily: 'Inter, sans-serif' }}>
            <Briefcase size={14} /> Opportunity
          </label>
          <select
            value={filters.opportunity}
            onChange={(e) => setFilters({...filters, opportunity: e.target.value})}
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: '10px',
              border: '2px solid #e5e7eb',
              fontSize: '0.9rem',
              fontFamily: 'Inter, sans-serif',
              background: 'white'
            }}
          >
            <option value="">Opportunities</option>
            <option value="business">Business</option>
            <option value="investment">Investment</option>
            <option value="trade">Trade</option>
            <option value="employment">Employment</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 600, color: '#0c1f32', marginBottom: '6px', fontFamily: 'Inter, sans-serif' }}>
            <Calendar size={14} /> Event
          </label>
          <select
            value={filters.event}
            onChange={(e) => setFilters({...filters, event: e.target.value})}
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: '10px',
              border: '2px solid #e5e7eb',
              fontSize: '0.9rem',
              fontFamily: 'Inter, sans-serif',
              background: 'white'
            }}
          >
            <option value="">Events</option>
            <option value="conference">Conferences</option>
            <option value="expo">Expos</option>
            <option value="festival">Festivals</option>
            <option value="trade_show">Trade Shows</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        style={{
          width: '100%',
          padding: '14px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
          color: 'white',
          fontSize: '1rem',
          fontWeight: 700,
          fontFamily: 'Inter, sans-serif',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          boxShadow: '0 4px 15px rgba(14, 165, 233, 0.3)',
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
      >
        <Search size={18} />
        Search & Discover
      </button>
    </form>
  )
}

export default SearchBar
