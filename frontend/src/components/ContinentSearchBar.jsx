import React, { useState } from 'react'
import { Search } from 'lucide-react'

const ContinentSearchBar = ({ countries, onFilter }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearch = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    if (onFilter) {
      onFilter(value)
    }
  }

  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      border: '2px solid rgba(14, 165, 233, 0.1)',
      marginBottom: '48px'
    }}>
      <div style={{ position: 'relative' }}>
        <Search 
          size={20} 
          style={{
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#6b7280'
          }}
        />
        <input
          type="text"
          placeholder="Search countries..."
          value={searchTerm}
          onChange={handleSearch}
          style={{
            width: '100%',
            padding: '14px 16px 14px 48px',
            borderRadius: '12px',
            border: '2px solid #e5e7eb',
            fontSize: '1rem',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 500,
            background: 'white',
            transition: 'all 0.2s',
            outline: 'none'
          }}
          onFocus={(e) => e.target.style.borderColor = '#0ea5e9'}
          onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
        />
      </div>
      {searchTerm && (
        <p style={{
          marginTop: '12px',
          fontSize: '0.875rem',
          color: '#6b7280',
          fontFamily: 'Inter, sans-serif'
        }}>
          Searching for: <strong>{searchTerm}</strong>
        </p>
      )}
    </div>
  )
}

export default ContinentSearchBar
