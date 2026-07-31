import React, { useState, useMemo } from 'react'
import { Globe, Search, Plus, Edit2, Trash2, X, Flag, CheckCircle, XCircle } from 'lucide-react'

const getSafeImageSrc = (url) => {
  if (!url || typeof url !== 'string') return null
  if (url.startsWith('data:') || url.startsWith('http://') || url.startsWith('https://')) return url
  if (url.startsWith('/') && /\.(jpe?g|png|gif|webp|svg)(\?.*)?$/i.test(url)) return url
  if (url.length > 100) return `data:image/jpeg;base64,${url.replace(/^data:[^,]+,/, '')}`
  return null
}
import { useCountries, useRegions, useCreateCountry, useUpdateCountry, useDeleteCountry } from '../../hooks/useConvex'
import { toast } from 'react-toastify'

const FONT = "'Inter', system-ui, sans-serif"

const EMPTY_FORM = { name: '', countryCode: '', regionId: '', description: '', status: 'active', imageUrl: '' }

const Countries = () => {
  const countriesRaw = useCountries() ?? []
  const allCountries  = useMemo(() => countriesRaw, [countriesRaw])

  const [search, setSearch]         = useState('')
  const [showForm, setShowForm]     = useState(false)
  const [form, setForm]             = useState(EMPTY_FORM)
  const [editingId, setEditingId]   = useState(null)
  const [confirmDel, setConfirmDel] = useState(null)
  const [saving, setSaving]         = useState(false)

  const createCountry = useCreateCountry()
  const updateCountry = useUpdateCountry()
  const deleteCountry = useDeleteCountry()
  const regionsData   = useRegions('active') ?? []

  const filtered = useMemo(() =>
    allCountries.filter(c =>
      !search || `${c.name} ${c.countryCode || ''}`.toLowerCase().includes(search.toLowerCase())
    ), [allCountries, search])

  const openCreate = () => { setForm(EMPTY_FORM); setEditingId(null); setShowForm(true) }
  const openEdit   = (c)  => { setForm({ name: c.name || '', countryCode: c.countryCode || '', regionId: c.regionId || '', description: c.description || '', status: c.status || 'active', imageUrl: c.imageUrl || '' }); setEditingId(c._id); setShowForm(true) }

  const handleSave = async () => {
    if (!form.name.trim()) return toast.error('Country name is required')
    if (!editingId && !form.regionId) return toast.error('Region is required')
    setSaving(true)
    try {
      if (editingId) {
        await updateCountry({ id: editingId, name: form.name, description: form.description, status: form.status, imageUrl: form.imageUrl })
        toast.success('Country updated')
      } else {
        await createCountry({ regionId: form.regionId, name: form.name, countryCode: form.countryCode, description: form.description, imageUrl: form.imageUrl, status: form.status })
        toast.success('Country created')
      }
      setShowForm(false)
    } catch (e) { toast.error(e.message) }
    setSaving(false)
  }

  const handleDelete = async (c) => {
    try { await deleteCountry({ id: c._id }); toast.success(`"${c.name}" deleted`); setConfirmDel(null) }
    catch (e) { toast.error(e.message) }
  }

  const inp = { padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontFamily: FONT, fontSize: '0.875rem', outline: 'none', width: '100%', background: 'white', color: '#0f172a' }

  const cStats = useMemo(() => ({
    total:    allCountries.length,
    active:   allCountries.filter(c=>c.status==='active').length,
    inactive: allCountries.filter(c=>c.status==='inactive').length,
  }), [allCountries])

  return (
    <div style={{ fontFamily: FONT }}>

      {/* HERO */}
      <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#0ea5e9 100%)', borderRadius:'20px', padding:'28px 32px', marginBottom:'20px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'160px', height:'160px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
        <div style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'16px' }}>
          <div>
            <div style={{ fontSize:'0.7rem', fontWeight:700, color:'rgba(255,255,255,0.45)', letterSpacing:'0.12em', marginBottom:'6px' }}>DESTINATIONS</div>
            <h1 style={{ fontSize:'1.75rem', fontWeight:900, color:'white', letterSpacing:'-0.02em', marginBottom:'4px' }}>Countries</h1>
            <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.875rem' }}>{cStats.total} countr{cStats.total!==1?'ies':'y'} · {cStats.active} active</p>
          </div>
          <button onClick={openCreate}
            style={{ padding:'11px 22px', background:'white', color:'#0f172a', border:'none', borderRadius:'12px', cursor:'pointer', fontWeight:700, display:'flex', alignItems:'center', gap:'8px', fontSize:'0.875rem', fontFamily:FONT, flexShrink:0 }}>
            <Plus size={15}/> Add Country
          </button>
        </div>
      </div>

      {/* STAT MINI CARDS */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))', gap:'12px', marginBottom:'20px' }}>
        {[
          { label:'Total',    value: cStats.total,    icon: Globe,        grad:'linear-gradient(135deg,#0ea5e9,#0369a1)' },
          { label:'Active',   value: cStats.active,   icon: CheckCircle,  grad:'linear-gradient(135deg,#22c55e,#16a34a)' },
          { label:'Inactive', value: cStats.inactive, icon: XCircle,      grad:'linear-gradient(135deg,#f59e0b,#d97706)' },
        ].map(c=>{ const Icon=c.icon; return (
          <div key={c.label} style={{ background:'white', borderRadius:'14px', padding:'16px', border:'1px solid #e2e8f0', transition:'all 0.2s' }}
            onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 8px 20px rgba(0,0,0,0.08)'}}
            onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none'}}>
            <div style={{ width:'34px',height:'34px',borderRadius:'9px',background:c.grad,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'10px',boxShadow:'0 4px 8px rgba(0,0,0,0.15)'}}><Icon size={15} style={{color:'white'}}/></div>
            <div style={{ fontSize:'1.5rem', fontWeight:900, color:'#0f172a', lineHeight:1, marginBottom:'3px' }}>{c.value}</div>
            <div style={{ fontSize:'0.72rem', color:'#64748b', fontWeight:600 }}>{c.label}</div>
          </div>
        )})}
      </div>

      {/* SEARCH */}
      <div style={{ position:'relative', marginBottom:'16px', maxWidth:'360px' }}>
        <Search size={15} style={{ position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)', color:'#94a3b8' }} />
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search countries…"
          style={{ ...inp, paddingLeft:'36px' }} />
      </div>

      {/* FORM DRAWER */}
      {showForm && (
        <div style={{ background:'white', borderRadius:'16px', border:'1px solid #e2e8f0', marginBottom:'20px', overflow:'hidden', boxShadow:'0 4px 20px rgba(0,0,0,0.07)' }}>
          <div style={{ background:'linear-gradient(135deg,#f8fafc,#f1f5f9)', padding:'18px 24px', borderBottom:'1px solid #e2e8f0', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <h3 style={{ fontWeight:800, color:'#0f172a', fontSize:'1rem' }}>{editingId ? '✏️ Edit Country' : '✨ Add New Country'}</h3>
            <button onClick={()=>setShowForm(false)} style={{ width:'30px',height:'30px',borderRadius:'8px',background:'#fee2e2',color:'#dc2626',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center' }}><X size={13}/></button>
          </div>
          <div style={{ padding:'24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
            {[
              { label: 'Country Name *', key: 'name', placeholder: 'e.g. Rwanda' },
              { label: 'Country Code', key: 'countryCode', placeholder: 'e.g. RW' },
              { label: 'Image URL', key: 'imageUrl', placeholder: 'https://...' },
            ].map(f => (
              <div key={f.key}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#374151', marginBottom: '6px' }}>{f.label}</label>
                <input value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} style={inp} />
              </div>
            ))}
            {!editingId && (
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#374151', marginBottom: '6px' }}>Region *</label>
                <select value={form.regionId} onChange={e => setForm(p => ({ ...p, regionId: e.target.value }))} style={inp}>
                  <option value="">Select region</option>
                  {regionsData.map(r => (
                    <option key={r._id} value={r._id}>{r.name}</option>
                  ))}
                </select>
              </div>
            )}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#374151', marginBottom: '6px' }}>Status</label>
              <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))} style={inp}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#374151', marginBottom: '6px' }}>Description</label>
              <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Brief country description…" rows={2}
                style={{ ...inp, resize: 'vertical' }} />
            </div>
          </div>
          <div style={{ display:'flex', gap:'10px', paddingTop:'8px' }}>
            <button onClick={handleSave} disabled={saving}
              style={{ padding:'10px 22px', background: saving?'#94a3b8':'linear-gradient(135deg,#0ea5e9,#0369a1)', color:'white', border:'none', borderRadius:'10px', fontWeight:700, fontSize:'0.875rem', cursor: saving?'not-allowed':'pointer', boxShadow: saving?'none':'0 4px 12px rgba(14,165,233,0.3)' }}>
              {saving ? 'Saving…' : editingId ? 'Save Changes' : 'Create Country'}
            </button>
            <button onClick={()=>setShowForm(false)} style={{ padding:'10px 20px', background:'#f1f5f9', color:'#64748b', border:'none', borderRadius:'10px', fontWeight:600, fontSize:'0.875rem', cursor:'pointer' }}>Cancel</button>
          </div>
          </div>
        </div>
      )}

      {/* TABLE */}
      <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #f1f5f9' }}>
                {['Flag / Name', 'Code', 'Region', 'Status', 'Description', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.05em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} style={{ padding: '60px', textAlign: 'center', color: '#94a3b8' }}>
                  <Globe size={36} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
                  <div>No countries found</div>
                </td></tr>
              ) : filtered.map((c, i) => (
                <tr key={c._id} style={{ borderBottom: '1px solid #f8fafc', background: i % 2 === 0 ? 'white' : '#fafbfc' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f0f9ff'}
                  onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'white' : '#fafbfc'}>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '38px', height: '38px', borderRadius: '9px', overflow: 'hidden', flexShrink: 0, background: '#e0f2fe' }}>
                        {getSafeImageSrc(c.imageUrl) ? <img src={getSafeImageSrc(c.imageUrl)} alt={c.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />
                          : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Flag size={16} style={{ color: '#0ea5e9' }} /></div>}
                      </div>
                      <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0f172a' }}>{c.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '0.85rem', color: '#475569', fontWeight: 600 }}>{c.countryCode || '—'}</td>
                  <td style={{ padding: '14px 16px', fontSize: '0.85rem', color: '#64748b' }}>{regionsData.find(r => r._id === c.regionId)?.name || '—'}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: 700, background: c.status === 'active' ? '#dcfce7' : '#fee2e2', color: c.status === 'active' ? '#16a34a' : '#dc2626' }}>
                      {c.status}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: '0.82rem', color: '#64748b', maxWidth: '220px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.description || '—'}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button onClick={() => openEdit(c)} style={{ padding: '6px 10px', background: '#e0f2fe', color: '#0369a1', border: 'none', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', fontWeight: 600 }}>
                        <Edit2 size={12} /> Edit
                      </button>
                      {confirmDel === c._id ? (
                        <>
                          <button onClick={() => handleDelete(c)} style={{ padding: '6px 10px', background: '#fef2f2', color: '#dc2626', border: '1px solid #fca5a5', borderRadius: '6px', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 700 }}>Confirm</button>
                          <button onClick={() => setConfirmDel(null)} style={{ padding: '6px 8px', background: '#f1f5f9', color: '#64748b', border: 'none', borderRadius: '6px', cursor: 'pointer' }}><X size={12} /></button>
                        </>
                      ) : (
                        <button onClick={() => setConfirmDel(c._id)} style={{ padding: '6px 8px', background: '#fef2f2', color: '#dc2626', border: 'none', borderRadius: '6px', cursor: 'pointer' }}><Trash2 size={13} /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '12px 16px', borderTop: '1px solid #f1f5f9', fontSize: '0.78rem', color: '#94a3b8' }}>
          {filtered.length} of {allCountries.length} countries
        </div>
      </div>
    </div>
  )
}

export default Countries
