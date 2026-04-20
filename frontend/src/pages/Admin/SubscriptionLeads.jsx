import React, { useMemo, useState } from 'react'
import { useMutation, useQuery } from 'convex/react'
import { api } from '../../../../convex/_generated/api'
import { toast } from 'react-toastify'
import { Search, Phone, Mail, Globe2, Calendar, Star, Save } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const fmtDateTime = (ts) => {
  if (!ts) return '—'
  try {
    return new Date(ts).toLocaleString('en-GB', { year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' })
  } catch {
    return '—'
  }
}

const SubscriptionLeads = () => {
  const tours = useQuery(api.tours.getAll, { status: 'active' }) ?? []
  const leadsRaw = useQuery(api.subscriptionLeads.getAll, { limit: 500 }) ?? []
  const leads = useMemo(() => leadsRaw, [leadsRaw])

  const recommendedTourId = useQuery(api.systemSettings.getRecommendedTourId, {})
  const setRecommendedTourId = useMutation(api.systemSettings.setRecommendedTourId)

  const [search, setSearch] = useState('')
  const [selectedTourId, setSelectedTourId] = useState(recommendedTourId || '')
  const [saving, setSaving] = useState(false)

  const filtered = useMemo(() => {
    if (!search) return leads
    const s = search.toLowerCase()
    return leads.filter(l => `${l.name} ${l.email} ${l.country} ${l.whatsapp || ''}`.toLowerCase().includes(s))
  }, [leads, search])

  const handleSave = async () => {
    setSaving(true)
    try {
      await setRecommendedTourId({ tourId: selectedTourId ? selectedTourId : null })
      toast.success('Recommended tour updated')
    } catch (e) {
      toast.error(e.message)
    }
    setSaving(false)
  }

  return (
    <div style={{ fontFamily: FONT }}>
      <div style={{ background: 'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#0ea5e9 100%)', borderRadius: '20px', padding: '26px 28px', marginBottom: '20px', color: 'white' }}>
        <div style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.55)', marginBottom: '6px' }}>SUBSCRIPTIONS</div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: '4px' }}>Subscription Leads</h1>
        <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem' }}>{leads.length} submission{leads.length !== 1 ? 's' : ''}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: '14px', marginBottom: '16px' }}>
        <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <Star size={16} style={{ color: '#0ea5e9' }} />
            <div style={{ fontWeight: 900, color: '#0f172a' }}>Recommended Tour (Modal)</div>
          </div>

          <select
            value={selectedTourId}
            onChange={(e) => setSelectedTourId(e.target.value)}
            style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', fontFamily: FONT, fontSize: '0.9rem', outline: 'none' }}
          >
            <option value="">None</option>
            {tours.map(t => (
              <option key={t._id} value={t._id}>{t.name}</option>
            ))}
          </select>

          <button
            onClick={handleSave}
            disabled={saving}
            style={{ marginTop: '10px', width: '100%', padding: '10px 12px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontFamily: FONT, fontWeight: 800, background: 'linear-gradient(135deg,#0ea5e9,#0369a1)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: saving ? 0.7 : 1 }}
          >
            <Save size={15} /> {saving ? 'Saving...' : 'Save Recommended Tour'}
          </button>
        </div>

        <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <Search size={16} style={{ color: '#64748b' }} />
            <div style={{ fontWeight: 900, color: '#0f172a' }}>Search</div>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, WhatsApp, country…"
            style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', fontFamily: FONT, fontSize: '0.9rem', outline: 'none' }}
          />
          <div style={{ marginTop: '10px', fontSize: '0.78rem', color: '#94a3b8', fontWeight: 700 }}>
            Showing {filtered.length} result{filtered.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f8fafc' }}>
                {['Name', 'Email', 'WhatsApp', 'Country', 'Host', 'Tour', 'Submitted'].map(h => (
                  <th key={h} style={{ padding: '12px 14px', textAlign: 'left', fontSize: '0.68rem', fontWeight: 800, color: '#94a3b8', letterSpacing: '0.06em', textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>
                    No submissions yet.
                  </td>
                </tr>
              ) : filtered.map((l, i) => (
                <tr key={l._id} style={{ borderBottom: '1px solid #f8fafc', background: i % 2 === 0 ? 'white' : '#fafbfc' }}>
                  <td style={{ padding: '12px 14px', fontWeight: 800, color: '#0f172a', whiteSpace: 'nowrap' }}>{l.name}</td>
                  <td style={{ padding: '12px 14px', color: '#334155', whiteSpace: 'nowrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Mail size={14} />{l.email}</span>
                  </td>
                  <td style={{ padding: '12px 14px', color: '#334155', whiteSpace: 'nowrap' }}>
                    {l.whatsapp ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Phone size={14} />{l.whatsapp}</span> : '—'}
                  </td>
                  <td style={{ padding: '12px 14px', color: '#334155', whiteSpace: 'nowrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Globe2 size={14} />{l.country}</span>
                  </td>
                  <td style={{ padding: '12px 14px', color: '#64748b', whiteSpace: 'nowrap' }}>{l.host || '—'}</td>
                  <td style={{ padding: '12px 14px', color: '#0f172a', fontWeight: 700, whiteSpace: 'nowrap' }}>{tours.find(t => t._id === l.tourId)?.name || '—'}</td>
                  <td style={{ padding: '12px 14px', color: '#64748b', whiteSpace: 'nowrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Calendar size={14} />{fmtDateTime(l.createdAt)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionLeads
