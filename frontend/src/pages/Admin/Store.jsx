import React, { useState, useMemo } from 'react'
import { useStoreProducts, useCreateStoreProduct, useUpdateStoreProduct, useDeleteStoreProduct } from '../../hooks/useConvex'
import { ShoppingBag, Search, Plus, Edit2, Trash2, X, Tag, Star, Package, DollarSign, Check } from 'lucide-react'
import { toast } from 'react-toastify'

const FONT = "'Inter', system-ui, sans-serif"

const EMPTY_FORM = {
  name: '', slug: '', description: '', price: '', salePrice: '',
  category: '', imageUrl: '', stock: '', isFeatured: false, isOnSale: false, status: 'active'
}

const Store = () => {
  const allProducts  = useStoreProducts() ?? []
  const createProduct = useCreateStoreProduct()
  const updateProduct = useUpdateStoreProduct()
  const deleteProduct = useDeleteStoreProduct()

  const [search, setSearch]         = useState('')
  const [filterCat, setFilterCat]   = useState('all')
  const [showForm, setShowForm]     = useState(false)
  const [form, setForm]             = useState(EMPTY_FORM)
  const [editingId, setEditingId]   = useState(null)
  const [confirmDel, setConfirmDel] = useState(null)
  const [saving, setSaving]         = useState(false)
  const [activeView, setActiveView] = useState('table')

  const categories = useMemo(() => {
    const cats = new Set(allProducts.map(p => p.category).filter(Boolean))
    return ['all', ...cats]
  }, [allProducts])

  const filtered = useMemo(() =>
    allProducts.filter(p => {
      const matchSearch = !search || `${p.name} ${p.category || ''}`.toLowerCase().includes(search.toLowerCase())
      const matchCat = filterCat === 'all' || p.category === filterCat
      return matchSearch && matchCat
    }), [allProducts, search, filterCat])

  const stats = useMemo(() => ({
    total:    allProducts.length,
    featured: allProducts.filter(p => p.isFeatured).length,
    onSale:   allProducts.filter(p => p.isOnSale).length,
    revenue:  allProducts.reduce((s, p) => s + (p.price || 0), 0),
  }), [allProducts])

  const openCreate = () => { setForm(EMPTY_FORM); setEditingId(null); setShowForm(true) }
  const openEdit   = (p)  => {
    setForm({
      name: p.name || '', slug: p.slug || '', description: p.description || '',
      price: p.price || '', salePrice: p.salePrice || '', category: p.category || '',
      imageUrl: p.imageUrl || '', stock: p.stock ?? '', isFeatured: p.isFeatured || false,
      isOnSale: p.isOnSale || false, status: p.status || 'active'
    })
    setEditingId(p._id); setShowForm(true)
  }

  const handleSave = async () => {
    if (!form.name.trim()) return toast.error('Product name is required')
    if (!form.price) return toast.error('Price is required')
    setSaving(true)
    try {
      const payload = {
        ...form,
        price:     parseFloat(form.price) || 0,
        salePrice: form.salePrice ? parseFloat(form.salePrice) : undefined,
        stock:     form.stock !== '' ? parseInt(form.stock) : undefined,
        slug:      form.slug || form.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      }
      const stockQty = form.stock !== '' ? parseInt(form.stock) : undefined
      if (editingId) {
        await updateProduct({ id: editingId, name: payload.name, price: payload.price, stockQuantity: stockQty, status: payload.status, isFeatured: payload.isFeatured })
        toast.success('Product updated')
      } else {
        await createProduct({ name: payload.name, slug: payload.slug, price: payload.price, salePrice: payload.salePrice, description: payload.description, category: payload.category, imageUrl: payload.imageUrl, stock: stockQty, isFeatured: payload.isFeatured, isOnSale: payload.isOnSale, status: payload.status })
        toast.success('Product created')
      }
      setShowForm(false)
    } catch (e) { toast.error(e.message) }
    setSaving(false)
  }

  const handleDelete = async (p) => {
    try { await deleteProduct({ id: p._id }); toast.success(`"${p.name}" deleted`); setConfirmDel(null) }
    catch (e) { toast.error(e.message) }
  }

  const fmt = n => `$${(n || 0).toLocaleString()}`
  const inp = { padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontFamily: FONT, fontSize: '0.875rem', outline: 'none', width: '100%', background: 'white', color: '#0f172a' }

  return (
    <div style={{ fontFamily: FONT }}>

      {/* HERO */}
      <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#7c3aed 100%)', borderRadius:'20px', padding:'28px 32px', marginBottom:'20px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'160px', height:'160px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
        <div style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'16px' }}>
          <div>
            <div style={{ fontSize:'0.7rem', fontWeight:700, color:'rgba(255,255,255,0.45)', letterSpacing:'0.12em', marginBottom:'6px' }}>COMMERCE</div>
            <h1 style={{ fontSize:'1.75rem', fontWeight:900, color:'white', letterSpacing:'-0.02em', marginBottom:'4px' }}>Store Management</h1>
            <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.875rem' }}>{allProducts.length} product{allProducts.length!==1?'s':''} · {stats.featured} featured</p>
          </div>
          <button onClick={openCreate}
            style={{ padding:'11px 22px', background:'white', color:'#0f172a', border:'none', borderRadius:'12px', cursor:'pointer', fontWeight:700, display:'flex', alignItems:'center', gap:'8px', fontSize:'0.875rem', fontFamily:FONT, flexShrink:0 }}>
            <Plus size={15}/> Add Product
          </button>
        </div>
      </div>

      {/* STAT CARDS */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))', gap:'12px', marginBottom:'20px' }}>
        {[
          { label:'Total Products', value: stats.total,    icon: Package,    grad:'linear-gradient(135deg,#7c3aed,#6d28d9)' },
          { label:'Featured',      value: stats.featured, icon: Star,       grad:'linear-gradient(135deg,#f59e0b,#d97706)' },
          { label:'On Sale',       value: stats.onSale,   icon: Tag,        grad:'linear-gradient(135deg,#8b5cf6,#7c3aed)' },
          { label:'Avg Price',     value: fmt(stats.revenue/(stats.total||1)), icon: DollarSign, grad:'linear-gradient(135deg,#22c55e,#16a34a)' },
        ].map(s=>{ const Icon=s.icon; return (
          <div key={s.label} style={{ background:'white', borderRadius:'14px', padding:'18px', border:'1px solid #e2e8f0', transition:'all 0.2s' }}
            onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 8px 20px rgba(0,0,0,0.08)'}}
            onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none'}}>
            <div style={{ width:'36px',height:'36px',borderRadius:'10px',background:s.grad,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'10px',boxShadow:'0 4px 8px rgba(0,0,0,0.15)'}}><Icon size={16} style={{color:'white'}}/></div>
            <div style={{ fontSize:'1.5rem', fontWeight:900, color:'#0f172a', lineHeight:1, marginBottom:'3px' }}>{s.value}</div>
            <div style={{ fontSize:'0.73rem', color:'#64748b', fontWeight:600 }}>{s.label}</div>
          </div>
        )})}
      </div>

      {/* FILTERS */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
          <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…"
            style={{ ...inp, paddingLeft: '36px' }} />
        </div>
        <select value={filterCat} onChange={e => setFilterCat(e.target.value)} style={{ ...inp, width: 'auto', minWidth: '140px' }}>
          {categories.map(c => <option key={c} value={c}>{c === 'all' ? 'All Categories' : c}</option>)}
        </select>
      </div>

      {/* FORM */}
      {showForm && (
        <div style={{ background:'white', borderRadius:'16px', border:'1px solid #e2e8f0', marginBottom:'20px', overflow:'hidden', boxShadow:'0 4px 20px rgba(0,0,0,0.07)' }}>
          <div style={{ background:'linear-gradient(135deg,#f8fafc,#f1f5f9)', padding:'18px 24px', borderBottom:'1px solid #e2e8f0', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <h3 style={{ fontWeight:800, color:'#0f172a', fontSize:'1rem' }}>{editingId ? '✏️ Edit Product' : '✨ Add New Product'}</h3>
            <button onClick={()=>setShowForm(false)} style={{ width:'30px',height:'30px',borderRadius:'8px',background:'#fee2e2',color:'#dc2626',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center' }}><X size={13}/></button>
          </div>
          <div style={{ padding:'24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
            {[
              { label: 'Product Name *', key: 'name', placeholder: 'e.g. Safari Hat' },
              { label: 'Slug', key: 'slug', placeholder: 'auto-generated' },
              { label: 'Category', key: 'category', placeholder: 'e.g. Accessories' },
              { label: 'Price ($) *', key: 'price', placeholder: '29.99', type: 'number' },
              { label: 'Sale Price ($)', key: 'salePrice', placeholder: '19.99', type: 'number' },
              { label: 'Stock', key: 'stock', placeholder: '100', type: 'number' },
              { label: 'Image URL', key: 'imageUrl', placeholder: 'https://…' },
            ].map(f => (
              <div key={f.key}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#374151', marginBottom: '6px' }}>{f.label}</label>
                <input type={f.type || 'text'} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} style={inp} />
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
              <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Product description…" rows={2}
                style={{ ...inp, resize: 'vertical' }} />
            </div>
            <div style={{ display: 'flex', gap: '20px' }}>
              {[
                { key: 'isFeatured', label: 'Featured Product' },
                { key: 'isOnSale',   label: 'On Sale' },
              ].map(toggle => (
                <label key={toggle.key} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600, color: '#374151' }}>
                  <div onClick={() => setForm(p => ({ ...p, [toggle.key]: !p[toggle.key] }))}
                    style={{ width: '40px', height: '22px', borderRadius: '11px', background: form[toggle.key] ? '#0ea5e9' : '#e2e8f0', position: 'relative', transition: 'background 0.2s', cursor: 'pointer', flexShrink: 0 }}>
                    <div style={{ position: 'absolute', top: '3px', left: form[toggle.key] ? '21px' : '3px', width: '16px', height: '16px', background: 'white', borderRadius: '50%', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
                  </div>
                  {toggle.label}
                </label>
              ))}
            </div>
          </div>
          <div style={{ display:'flex', gap:'10px', paddingTop:'8px' }}>
            <button onClick={handleSave} disabled={saving}
              style={{ padding:'10px 22px', background: saving?'#94a3b8':'linear-gradient(135deg,#7c3aed,#6d28d9)', color:'white', border:'none', borderRadius:'10px', fontWeight:700, fontSize:'0.875rem', cursor: saving?'not-allowed':'pointer', boxShadow: saving?'none':'0 4px 12px rgba(109,40,217,0.3)' }}>
              {saving ? 'Saving…' : editingId ? 'Save Changes' : 'Create Product'}
            </button>
            <button onClick={()=>setShowForm(false)} style={{ padding:'10px 20px', background:'#f1f5f9', color:'#64748b', border:'none', borderRadius:'10px', fontWeight:600, fontSize:'0.875rem', cursor:'pointer' }}>Cancel</button>
          </div>
          </div>
        </div>
      )}

      {/* PRODUCT TABLE */}
      <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #f1f5f9' }}>
                {['Product', 'Category', 'Price', 'Sale', 'Stock', 'Tags', 'Status', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '13px 14px', textAlign: 'left', fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.05em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={8} style={{ padding: '60px', textAlign: 'center', color: '#94a3b8' }}>
                  <ShoppingBag size={36} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
                  <div>No products found</div>
                </td></tr>
              ) : filtered.map((p, i) => (
                <tr key={p._id} style={{ borderBottom: '1px solid #f8fafc', background: i % 2 === 0 ? 'white' : '#fafbfc' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f0f9ff'}
                  onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'white' : '#fafbfc'}>
                  <td style={{ padding: '13px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '9px', overflow: 'hidden', background: '#f1f5f9', flexShrink: 0 }}>
                        {p.imageUrl && (p.imageUrl.startsWith('data:') || p.imageUrl.startsWith('http') || p.imageUrl.startsWith('/') || p.imageUrl.length > 100)
                          ? <img src={p.imageUrl.startsWith('data:') || p.imageUrl.startsWith('http') || p.imageUrl.startsWith('/') ? p.imageUrl : `data:image/jpeg;base64,${p.imageUrl}`} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.style.display = 'none'} />
                          : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Package size={16} style={{ color: '#94a3b8' }} /></div>}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.875rem', color: '#0f172a' }}>{p.name}</div>
                        {p.slug && <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{p.slug}</div>}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '13px 14px', fontSize: '0.82rem', color: '#64748b' }}>{p.category || '—'}</td>
                  <td style={{ padding: '13px 14px', fontWeight: 700, color: '#0f172a', fontSize: '0.9rem' }}>{fmt(p.price)}</td>
                  <td style={{ padding: '13px 14px', fontSize: '0.85rem' }}>
                    {p.isOnSale && p.salePrice ? <span style={{ color: '#7c3aed', fontWeight: 700 }}>{fmt(p.salePrice)}</span> : <span style={{ color: '#94a3b8' }}>—</span>}
                  </td>
                  <td style={{ padding: '13px 14px', fontSize: '0.85rem', color: p.stock === 0 ? '#dc2626' : '#16a34a', fontWeight: 600 }}>
                    {p.stock !== undefined ? p.stock : '—'}
                  </td>
                  <td style={{ padding: '13px 14px' }}>
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {p.isFeatured && <span style={{ padding: '2px 7px', borderRadius: '5px', background: '#fef3c7', color: '#d97706', fontSize: '0.68rem', fontWeight: 700 }}>Featured</span>}
                      {p.isOnSale   && <span style={{ padding: '2px 7px', borderRadius: '5px', background: '#ede9fe', color: '#7c3aed', fontSize: '0.68rem', fontWeight: 700 }}>Sale</span>}
                    </div>
                  </td>
                  <td style={{ padding: '13px 14px' }}>
                    <span style={{ padding: '3px 9px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: 700, background: p.status === 'active' ? '#dcfce7' : '#fee2e2', color: p.status === 'active' ? '#16a34a' : '#dc2626' }}>
                      {p.status}
                    </span>
                  </td>
                  <td style={{ padding: '13px 14px' }}>
                    <div style={{ display: 'flex', gap: '5px' }}>
                      <button onClick={() => openEdit(p)} style={{ padding: '5px 9px', background: '#e0f2fe', color: '#0369a1', border: 'none', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.75rem', fontWeight: 600 }}>
                        <Edit2 size={11} /> Edit
                      </button>
                      {confirmDel === p._id ? (
                        <>
                          <button onClick={() => handleDelete(p)} style={{ padding: '5px 9px', background: '#fef2f2', color: '#dc2626', border: '1px solid #fca5a5', borderRadius: '6px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 700 }}>Confirm</button>
                          <button onClick={() => setConfirmDel(null)} style={{ padding: '5px 7px', background: '#f1f5f9', color: '#64748b', border: 'none', borderRadius: '6px', cursor: 'pointer' }}><X size={11} /></button>
                        </>
                      ) : (
                        <button onClick={() => setConfirmDel(p._id)} style={{ padding: '5px 7px', background: '#fef2f2', color: '#dc2626', border: 'none', borderRadius: '6px', cursor: 'pointer' }}><Trash2 size={12} /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '12px 16px', borderTop: '1px solid #f1f5f9', fontSize: '0.78rem', color: '#94a3b8' }}>
          {filtered.length} of {allProducts.length} products
        </div>
      </div>
    </div>
  )
}

export default Store
