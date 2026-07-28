import React, { useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const CountrySearchBar = ({ onSearch, categories = [] }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const update = (search, category) => {
    if (onSearch) onSearch({ search, category })
  }

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    update(e.target.value, selectedCategory)
  }

  const handleCategory = (e) => {
    setSelectedCategory(e.target.value)
    update(searchTerm, e.target.value)
  }

  const clear = () => {
    setSearchTerm('')
    setSelectedCategory('')
    update('', '')
  }

  const hasFilters = searchTerm || selectedCategory

  return (
    <div style={{ marginBottom: '48px' }}>
      <style>{`
        .csb-wrap {
          background: white;
          border-radius: 20px;
          border: 1.5px solid #e2e8f0;
          box-shadow: 0 4px 24px rgba(14,165,233,0.08), 0 1px 4px rgba(0,0,0,0.04);
          overflow: hidden;
          transition: box-shadow 0.2s, border-color 0.2s;
        }
        .csb-wrap:focus-within {
          box-shadow: 0 8px 36px rgba(14,165,233,0.14);
          border-color: rgba(14,165,233,0.35);
        }
        .csb-inner {
          display: flex;
          align-items: center;
        }
        .csb-search-wrap {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px 20px;
        }
        .csb-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 0.95rem;
          font-family: ${FONT};
          font-weight: 500;
          color: #0f172a;
          background: transparent;
        }
        .csb-input::placeholder { color: #94a3b8; }
        .csb-divider {
          width: 1px;
          height: 28px;
          background: #e2e8f0;
          flex-shrink: 0;
        }
        .csb-select-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 16px 20px;
          min-width: 200px;
        }
        .csb-select {
          border: none;
          outline: none;
          font-size: 0.9rem;
          font-family: ${FONT};
          font-weight: 500;
          color: #374151;
          background: transparent;
          cursor: pointer;
          flex: 1;
        }
        .csb-clear {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #f1f5f9;
          border: none;
          cursor: pointer;
          flex-shrink: 0;
          margin-right: 14px;
          transition: background 0.15s;
        }
        .csb-clear:hover { background: #e2e8f0; }
        @media (max-width: 600px) {
          .csb-inner { flex-direction: column; align-items: stretch; }
          .csb-divider { width: 100%; height: 1px; }
          .csb-select-wrap { min-width: 0; }
        }
      `}</style>

      <div className="csb-wrap">
        <div className="csb-inner">
          <div className="csb-search-wrap">
            <Search size={18} style={{ color: '#0ea5e9', flexShrink: 0 }} />
            <input
              className="csb-input"
              type="text"
              placeholder="Search tours by name or destination…"
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>

          {categories.length > 0 && (
            <>
              <div className="csb-divider" />
              <div className="csb-select-wrap">
                <SlidersHorizontal size={16} style={{ color: '#94a3b8', flexShrink: 0 }} />
                <select className="csb-select" value={selectedCategory} onChange={handleCategory}>
                  <option value="">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          {hasFilters && (
            <button className="csb-clear" onClick={clear} title="Clear filters">
              <X size={14} style={{ color: '#64748b' }} />
            </button>
          )}
        </div>
      </div>

      {hasFilters && (
        <p style={{ marginTop: '10px', fontSize: '0.8rem', color: '#64748b', fontFamily: FONT, paddingLeft: '4px' }}>
          {searchTerm && <span>Searching <strong style={{ color: '#0369a1' }}>"{searchTerm}"</strong></span>}
          {searchTerm && selectedCategory && <span style={{ margin: '0 6px', color: '#cbd5e1' }}>·</span>}
          {selectedCategory && <span>Category: <strong style={{ color: '#0369a1' }}>{categories.find(c => c.value === selectedCategory)?.label}</strong></span>}
        </p>
      )}
    </div>
  )
}

export default CountrySearchBar
