import React, { useState, useMemo } from 'react'
import { MapPin, Search, Plus, Edit2, Trash2, X, Globe2, CheckCircle, XCircle } from 'lucide-react'
import { useRegions, useCreateRegion, useUpdateRegion, useDeleteRegion } from '../../hooks/useConvex'
import { toast } from 'react-toastify'

const FONT = "'Inter', system-ui, sans-serif"
const EMPTY_FORM = { name: '', code: '', description: '', status: 'active', imageUrl: '' }

const Regions = () => {
  const regionsRaw = useRegions() ?? []
  const allRegions  = useMemo(() => regionsRaw, [regionsRaw])

  const [search, setSearch]         = useState('')
  const [showForm, setShowForm]     = useState(false)
  const [form, setForm]             = useState(EMPTY_FORM)
  const [editingId, setEditingId]   = useState(null)
  const [confirmDel, setConfirmDel] = useState(null)
  const [saving, setSaving]         = useState(false)

  const createRegion = useCreateRegion()
  const updateRegion = useUpdateRegion()
  const deleteRegion = useDeleteRegion()

  const filtered = useMemo(() =>
    allRegions.filter(r => !search || `${r.name} ${r.code || ''}`.toLowerCase().includes(search.toLowerCase())),
    [allRegions, search])

  const openCreate = () => { setForm(EMPTY_FORM); setEditingId(null); setShowForm(true) }
  const openEdit   = (r)  => { setForm({ name: r.name || '', code: r.code || '', description: r.description || '', status: r.status || 'active', imageUrl: r.imageUrl || '' }); setEditingId(r._id); setShowForm(true) }

  const handleSave = async () => {
    if (!form.name.trim()) return toast.error('Region name is required')
    setSaving(true)
    try {
      if (editingId) {
        await updateRegion({ id: editingId, name: form.name, description: form.description, status: form.status, imageUrl: form.imageUrl })
        toast.success('Region updated')
      } else {
        await createRegion({ name: form.name, code: form.code, description: form.description, imageUrl: form.imageUrl, status: form.status })
        toast.success('Region created')
      }
      setShowForm(false)
    } catch (e) { toast.error(e.message) }
    setSaving(false)
  }

  const handleDelete = async (r) => {
    try { await deleteRegion({ id: r._id }); toast.success(`"${r.name}" deleted`); setConfirmDel(null) }
    catch (e) { toast.error(e.message) }
  }

  const inp = { padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontFamily: FONT, fontSize: '0.875rem', outline: 'none', width: '100%', background: 'white', color: '#0f172a' }

  const REGION_COLORS = {
    africa: { bg: '#fef3c7', color: '#d97706' },
    europe: { bg: '#dbeafe', color: '#1d4ed8' },
    asia:   { bg: '#dcfce7', color: '#15803d' },
    americas: { bg: '#fce7f3', color: '#9d174d' },
    oceania: { bg: '#ede9fe', color: '#6d28d9' },
  }
  const getRegionColor = (name) => {
    const key = Object.keys(REGION_COLORS).find(k => (name || '').toLowerCase().includes(k))
    return key ? REGION_COLORS[key] : { bg: '#f1f5f9', color: '#475569' }
  }

  const rStats = useMemo(() => ({
    total:    allRegions.length,
    active:   allRegions.filter(r=>r.status==='active').length,
    inactive: allRegions.filter(r=>r.status==='inactive').length,
  }), [allRegions])

  return (
    <div style={{ fontFamily: FONT }}>

      {/* HERO */}
      <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#6366f1 100%)', borderRadius:'20px', padding:'28px 32px', marginBottom:'20px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'160px', height:'160px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
        <div style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'16px' }}>
          <div>
            <div style={{ fontSize:'0.7rem', fontWeight:700, color:'rgba(255,255,255,0.45)', letterSpacing:'0.12em', marginBottom:'6px' }}>GEOGRAPHY</div>
            <h1 style={{ fontSize:'1.75rem', fontWeight:900, color:'white', letterSpacing:'-0.02em', marginBottom:'4px' }}>Regions</h1>
            <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.875rem' }}>{rStats.total} region{rStats.total!==1?'s':''} · {rStats.active} active</p>
          </div>
          <button onClick={openCreate}
            style={{ padding:'11px 22px', background:'white', color:'#0f172a', border:'none', borderRadius:'12px', cursor:'pointer', fontWeight:700, display:'flex', alignItems:'center', gap:'8px', fontSize:'0.875rem', fontFamily:FONT, flexShrink:0 }}>
            <Plus size={15}/> Add Region
          </button>
        </div>
      </div>

      {/* STAT MINI CARDS */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))', gap:'12px', marginBottom:'20px' }}>
        {[
          { label:'Total',    value: rStats.total,    icon: MapPin,       grad:'linear-gradient(135deg,#6366f1,#4338ca)' },
          { label:'Active',   value: rStats.active,   icon: CheckCircle,  grad:'linear-gradient(135deg,#22c55e,#16a34a)' },
          { label:'Inactive', value: rStats.inactive, icon: XCircle,      grad:'linear-gradient(135deg,#f59e0b,#d97706)' },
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
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search regions…"
          style={{ ...inp, paddingLeft:'36px' }} />
      </div>

      {/* FORM */}
      {showForm && (
        <div style={{ background:'white', borderRadius:'16px', border:'1px solid #e2e8f0', marginBottom:'20px', overflow:'hidden', boxShadow:'0 4px 20px rgba(0,0,0,0.07)' }}>
          <div style={{ background:'linear-gradient(135deg,#f8fafc,#f1f5f9)', padding:'18px 24px', borderBottom:'1px solid #e2e8f0', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <h3 style={{ fontWeight:800, color:'#0f172a', fontSize:'1rem' }}>{editingId ? '✏️ Edit Region' : '✨ Add New Region'}</h3>
            <button onClick={()=>setShowForm(false)} style={{ width:'30px',height:'30px',borderRadius:'8px',background:'#fee2e2',color:'#dc2626',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center' }}><X size={13}/></button>
          </div>
          <div style={{ padding:'24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
            {[
              { label: 'Region Name *', key: 'name', placeholder: 'e.g. East Africa' },
              { label: 'Code', key: 'code', placeholder: 'e.g. EA' },
              { label: 'Image URL', key: 'imageUrl', placeholder: 'https://...' },
            ].map(f => (
              <div key={f.key}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#374151', marginBottom: '6px' }}>{f.label}</label>
                <input value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} style={inp} />
              </div>
            ))}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#374151', marginBottom: '6px' }}>Status</label>
              <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))} style={inp}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#374151', marginBottom: '6px' }}>Description</label>
              <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Brief region description…" rows={2}
                style={{ ...inp, resize: 'vertical' }} />
            </div>
          </div>
          <div style={{ display:'flex', gap:'10px', paddingTop:'8px' }}>
            <button onClick={handleSave} disabled={saving}
              style={{ padding:'10px 22px', background: saving?'#94a3b8':'linear-gradient(135deg,#6366f1,#4338ca)', color:'white', border:'none', borderRadius:'10px', fontWeight:700, fontSize:'0.875rem', cursor: saving?'not-allowed':'pointer', boxShadow: saving?'none':'0 4px 12px rgba(99,102,241,0.3)' }}>
              {saving ? 'Saving…' : editingId ? 'Save Changes' : 'Create Region'}
            </button>
            <button onClick={()=>setShowForm(false)} style={{ padding:'10px 20px', background:'#f1f5f9', color:'#64748b', border:'none', borderRadius:'10px', fontWeight:600, fontSize:'0.875rem', cursor:'pointer' }}>Cancel</button>
          </div>
          </div>
        </div>
      )}

      {/* CARDS GRID */}
      {filtered.length === 0 ? (
        <div style={{ background: 'white', borderRadius: '16px', padding: '60px', textAlign: 'center', border: '2px dashed #e2e8f0', color: '#94a3b8' }}>
          <Globe2 size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
          <p>No regions found</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {filtered.map(r => {
            const rc = getRegionColor(r.name)
            return (
              <div key={r._id} style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.1)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)' }}>

                {/* image / color header */}
                <div style={{ height: '100px', background: rc.bg, position: 'relative', overflow: 'hidden' }}>
                  {(r.imageUrl && (r.imageUrl.startsWith('data:') || r.imageUrl.startsWith('http') || r.imageUrl.startsWith('/')))
                    ? <img src={r.imageUrl} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />
                    : r.imageUrl && r.imageUrl.length > 100
                    ? <img src={`data:image/jpeg;base64,${r.imageUrl}`} alt={r.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />
                    : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><MapPin size={32} style={{ color: rc.color, opacity: 0.5 }} /></div>}
                  <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
                    <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 700, background: r.status === 'active' ? '#dcfce7' : '#fee2e2', color: r.status === 'active' ? '#16a34a' : '#dc2626' }}>
                      {r.status}
                    </span>
                  </div>
                </div>

                <div style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <h3 style={{ fontWeight: 800, color: '#0f172a', fontSize: '1rem', flex: 1 }}>{r.name}</h3>
                    {r.code && <span style={{ padding: '2px 8px', borderRadius: '6px', background: rc.bg, color: rc.color, fontSize: '0.72rem', fontWeight: 700 }}>{r.code}</span>}
                  </div>
                  {r.description && <p style={{ color: '#64748b', fontSize: '0.82rem', lineHeight: 1.5, marginBottom: '14px' }}>{r.description.slice(0, 90)}{r.description.length > 90 ? '…' : ''}</p>}
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => openEdit(r)} style={{ flex: 1, padding: '8px', background: '#e0f2fe', color: '#0369a1', border: 'none', borderRadius: '7px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', fontSize: '0.8rem', fontWeight: 700 }}>
                      <Edit2 size={13} /> Edit
                    </button>
                    {confirmDel === r._id ? (
                      <>
                        <button onClick={() => handleDelete(r)} style={{ flex: 1, padding: '8px', background: '#fef2f2', color: '#dc2626', border: '1px solid #fca5a5', borderRadius: '7px', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 700 }}>Delete?</button>
                        <button onClick={() => setConfirmDel(null)} style={{ padding: '8px 10px', background: '#f1f5f9', color: '#64748b', border: 'none', borderRadius: '7px', cursor: 'pointer' }}><X size={13} /></button>
                      </>
                    ) : (
                      <button onClick={() => setConfirmDel(r._id)} style={{ padding: '8px 10px', background: '#fef2f2', color: '#dc2626', border: 'none', borderRadius: '7px', cursor: 'pointer' }}><Trash2 size={14} /></button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Regions
