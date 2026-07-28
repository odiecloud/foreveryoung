import React, { useState } from 'react'
import { Search, X } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const ContinentSearchBar = ({ onFilter }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
    if (onFilter) onFilter(e.target.value)
  }

  const clear = () => {
    setSearchTerm('')
    if (onFilter) onFilter('')
  }

  return (
    <div style={{ marginBottom: '48px' }}>
      <style>{`
        .contbar-wrap {
          background: white;
          border-radius: 20px;
          border: 1.5px solid #e2e8f0;
          box-shadow: 0 4px 24px rgba(14,165,233,0.08), 0 1px 4px rgba(0,0,0,0.04);
          overflow: hidden;
          transition: box-shadow 0.2s, border-color 0.2s;
        }
        .contbar-wrap:focus-within {
          box-shadow: 0 8px 36px rgba(14,165,233,0.14);
          border-color: rgba(14,165,233,0.35);
        }
        .contbar-inner {
          display: flex;
          align-items: center;
          padding: 16px 20px;
          gap: 12px;
        }
        .contbar-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 0.95rem;
          font-family: ${FONT};
          font-weight: 500;
          color: #0f172a;
          background: transparent;
        }
        .contbar-input::placeholder { color: #94a3b8; }
        .contbar-clear {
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
          transition: background 0.15s;
        }
        .contbar-clear:hover { background: #e2e8f0; }
      `}</style>

      <div className="contbar-wrap">
        <div className="contbar-inner">
          <Search size={18} style={{ color: '#0ea5e9', flexShrink: 0 }} />
          <input
            className="contbar-input"
            type="text"
            placeholder="Search countries…"
            value={searchTerm}
            onChange={handleSearch}
          />
          {searchTerm && (
            <button className="contbar-clear" onClick={clear} title="Clear">
              <X size={14} style={{ color: '#64748b' }} />
            </button>
          )}
        </div>
      </div>

      {searchTerm && (
        <p style={{ marginTop: '10px', fontSize: '0.8rem', color: '#64748b', fontFamily: FONT, paddingLeft: '4px' }}>
          Searching for <strong style={{ color: '#0369a1' }}>"{searchTerm}"</strong>
        </p>
      )}
    </div>
  )
}

export default ContinentSearchBar
