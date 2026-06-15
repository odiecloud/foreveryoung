import React, { useState } from 'react'
import { Search, Filter } from 'lucide-react'

const CountrySearchBar = ({ onSearch, categories = [] }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const handleSearch = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    if (onSearch) {
      onSearch({ search: value, category: selectedCategory })
    }
  }

  const handleCategoryChange = (e) => {
    const value = e.target.value
    setSelectedCategory(value)
    if (onSearch) {
      onSearch({ search: searchTerm, category: value })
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
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '12px' }}>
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
            placeholder="Search tours by name, destination..."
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

        {categories.length > 0 && (
          <div style={{ position: 'relative', minWidth: '200px' }}>
            <Filter 
              size={18} 
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#6b7280',
                pointerEvents: 'none'
              }}
            />
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              style={{
                width: '100%',
                padding: '14px 16px 14px 42px',
                borderRadius: '12px',
                border: '2px solid #e5e7eb',
                fontSize: '0.95rem',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
                background: 'white',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>
        )}
      </div>
      
      {(searchTerm || selectedCategory) && (
        <div style={{
          marginTop: '12px',
          fontSize: '0.875rem',
          color: '#6b7280',
          fontFamily: 'Inter, sans-serif'
        }}>
          {searchTerm && <span>Searching: <strong>{searchTerm}</strong></span>}
          {searchTerm && selectedCategory && <span> • </span>}
          {selectedCategory && <span>Category: <strong>{categories.find(c => c.value === selectedCategory)?.label}</strong></span>}
        </div>
      )}
    </div>
  )
}

export default CountrySearchBar
