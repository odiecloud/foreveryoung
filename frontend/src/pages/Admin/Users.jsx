import React, { useState, useMemo } from 'react'
import { useUsers, useUpdateUser, useDeleteUser, useRegister } from '../../hooks/useConvex'
import { toast } from 'react-toastify'
import { Search, Trash2, Edit2, Check, X, Users as UsersIcon, UserCheck, ShieldCheck, Briefcase, UserCircle2, Filter, UserPlus, Eye, EyeOff } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const ROLE_META = {
  super_admin: { label:'Super Admin', bg:'#fee2e2', color:'#dc2626', ring:'#fca5a5', grad:'linear-gradient(135deg,#ef4444,#dc2626)' },
  mca:         { label:'MCA',         bg:'#ede9fe', color:'#7c3aed', ring:'#c4b5fd', grad:'linear-gradient(135deg,#8b5cf6,#7c3aed)' },
  advisor:     { label:'Advisor',     bg:'#dcfce7', color:'#16a34a', ring:'#86efac', grad:'linear-gradient(135deg,#22c55e,#16a34a)' },
  client:      { label:'Client',      bg:'#e0f2fe', color:'#0369a1', ring:'#7dd3fc', grad:'linear-gradient(135deg,#0ea5e9,#0369a1)' },
}
const STATUS_META = {
  active:   { bg:'#dcfce7', color:'#16a34a', dot:'#22c55e' },
  inactive: { bg:'#fee2e2', color:'#dc2626', dot:'#ef4444' },
}

const getInitials = (u) => `${u.firstName?.[0]??''}${u.lastName?.[0]??''}`.toUpperCase() || '?'

const inp = { padding:'7px 10px', border:'1px solid #cbd5e1', borderRadius:'7px', fontSize:'0.82rem', fontFamily:FONT, outline:'none', background:'white', color:'#0f172a', width:'90px' }
const sel = { padding:'6px 8px', border:'1px solid #cbd5e1', borderRadius:'7px', fontSize:'0.82rem', fontFamily:FONT, background:'white', color:'#0f172a', cursor:'pointer' }

const BLANK_CREATE = { firstName:'', lastName:'', email:'', password:'', role:'client', status:'active' }

const Users = () => {
  const allUsersRaw = useUsers() ?? []
  const allUsers    = useMemo(() => allUsersRaw, [allUsersRaw])
  const updateUser  = useUpdateUser()
  const deleteUser  = useDeleteUser()
  const register    = useRegister()

  const [search,        setSearch]        = useState('')
  const [filterRole,    setFilterRole]    = useState('all')
  const [filterStatus,  setFilterStatus]  = useState('all')
  const [editingId,     setEditingId]     = useState(null)
  const [editForm,      setEditForm]      = useState({})
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [showCreate,    setShowCreate]    = useState(false)
  const [createForm,    setCreateForm]    = useState(BLANK_CREATE)
  const [showPw,        setShowPw]        = useState(false)
  const [creating,      setCreating]      = useState(false)

  const filtered = useMemo(() => allUsers.filter(u => {
    const mR = filterRole   === 'all' || u.role   === filterRole
    const mS = filterStatus === 'all' || u.status === filterStatus
    const mQ = !search || `${u.firstName} ${u.lastName} ${u.email}`.toLowerCase().includes(search.toLowerCase())
    return mR && mS && mQ
  }), [allUsers, filterRole, filterStatus, search])

  const counts = useMemo(() => ({
    total:    allUsers.length,
    active:   allUsers.filter(u => u.status === 'active').length,
    advisors: allUsers.filter(u => u.role === 'advisor').length,
    mca:      allUsers.filter(u => u.role === 'mca').length,
    clients:  allUsers.filter(u => u.role === 'client').length,
  }), [allUsers])

  const startEdit = (u) => { setEditingId(u._id); setEditForm({ firstName: u.firstName||'', lastName: u.lastName||'', role: u.role, status: u.status }) }
  const saveEdit  = async (u) => {
    try { await updateUser({ id:u._id, ...editForm }); toast.success('User updated'); setEditingId(null) }
    catch { toast.error('Update failed') }
  }
  const handleDelete = async (u) => {
    try { await deleteUser({ id:u._id }); toast.success('User deleted'); setConfirmDelete(null) }
    catch { toast.error('Delete failed') }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!createForm.email || !createForm.password) { toast.warning('Email and password are required'); return }
    if (createForm.password.length < 8) { toast.warning('Password must be at least 8 characters'); return }
    setCreating(true)
    try {
      await register({
        email: createForm.email,
        firstName: createForm.firstName,
        lastName: createForm.lastName,
        password: createForm.password,
        role: createForm.role,
        status: createForm.status,
      })
      toast.success(`User ${createForm.firstName || createForm.email} created successfully`)
      setShowCreate(false)
      setCreateForm(BLANK_CREATE)
      setShowPw(false)
    } catch (err) {
      toast.error(err?.message || 'Failed to create user')
    } finally {
      setCreating(false)
    }
  }

  const statCards = [
    { label:'Total Users', value:counts.total,    icon:UsersIcon,    grad:'linear-gradient(135deg,#0ea5e9,#6366f1)', bg:'#e0f2fe' },
    { label:'Active',      value:counts.active,   icon:UserCheck,    grad:'linear-gradient(135deg,#22c55e,#16a34a)', bg:'#dcfce7' },
    { label:'Advisors',    value:counts.advisors, icon:ShieldCheck,  grad:'linear-gradient(135deg,#8b5cf6,#7c3aed)', bg:'#ede9fe' },
    { label:'MCA',         value:counts.mca,      icon:Briefcase,    grad:'linear-gradient(135deg,#f59e0b,#d97706)', bg:'#fef3c7' },
    { label:'Clients',     value:counts.clients,  icon:UserCircle2,  grad:'linear-gradient(135deg,#ec4899,#db2777)', bg:'#fce7f3' },
  ]

  return (
    <div style={{ fontFamily:FONT }}>

      {/* CREATE USER MODAL */}
      {showCreate && (
        <div style={{ position:'fixed', inset:0, background:'rgba(15,23,42,0.6)', backdropFilter:'blur(4px)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center', padding:'20px' }}
          onClick={e=>{ if(e.target===e.currentTarget){ setShowCreate(false); setCreateForm(BLANK_CREATE) } }}>
          <div style={{ background:'white', borderRadius:'20px', width:'100%', maxWidth:'480px', boxShadow:'0 32px 64px rgba(0,0,0,0.25)', overflow:'hidden' }}>
            {/* Modal Header */}
            <div style={{ background:'linear-gradient(135deg,#0f172a,#1e3a5f)', padding:'24px 28px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <div>
                <div style={{ fontSize:'0.7rem', color:'rgba(255,255,255,0.4)', fontWeight:700, letterSpacing:'0.1em', marginBottom:'4px' }}>ADMIN ACTION</div>
                <h2 style={{ color:'white', fontWeight:900, fontSize:'1.2rem', margin:0 }}>Create New User</h2>
              </div>
              <button onClick={()=>{ setShowCreate(false); setCreateForm(BLANK_CREATE) }}
                style={{ background:'rgba(255,255,255,0.1)', border:'none', borderRadius:'8px', width:'32px', height:'32px', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'rgba(255,255,255,0.7)' }}>
                <X size={16}/>
              </button>
            </div>
            {/* Modal Form */}
            <form onSubmit={handleCreate} style={{ padding:'28px' }}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px', marginBottom:'14px' }}>
                <div>
                  <label style={{ fontSize:'0.75rem', fontWeight:700, color:'#374151', display:'block', marginBottom:'5px' }}>First Name</label>
                  <input value={createForm.firstName} onChange={e=>setCreateForm(f=>({...f,firstName:e.target.value}))} placeholder="Jean"
                    style={{ width:'100%', padding:'9px 12px', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontSize:'0.875rem', fontFamily:FONT, outline:'none', boxSizing:'border-box' }} />
                </div>
                <div>
                  <label style={{ fontSize:'0.75rem', fontWeight:700, color:'#374151', display:'block', marginBottom:'5px' }}>Last Name</label>
                  <input value={createForm.lastName} onChange={e=>setCreateForm(f=>({...f,lastName:e.target.value}))} placeholder="Doe"
                    style={{ width:'100%', padding:'9px 12px', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontSize:'0.875rem', fontFamily:FONT, outline:'none', boxSizing:'border-box' }} />
                </div>
              </div>
              <div style={{ marginBottom:'14px' }}>
                <label style={{ fontSize:'0.75rem', fontWeight:700, color:'#374151', display:'block', marginBottom:'5px' }}>Email *</label>
                <input type="email" value={createForm.email} onChange={e=>setCreateForm(f=>({...f,email:e.target.value}))} placeholder="user@example.com" required
                  style={{ width:'100%', padding:'9px 12px', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontSize:'0.875rem', fontFamily:FONT, outline:'none', boxSizing:'border-box' }} />
              </div>
              <div style={{ marginBottom:'14px', position:'relative' }}>
                <label style={{ fontSize:'0.75rem', fontWeight:700, color:'#374151', display:'block', marginBottom:'5px' }}>Password * <span style={{ color:'#94a3b8', fontWeight:500 }}>(min 8 chars)</span></label>
                <input type={showPw?'text':'password'} value={createForm.password} onChange={e=>setCreateForm(f=>({...f,password:e.target.value}))} placeholder="••••••••" required
                  style={{ width:'100%', padding:'9px 40px 9px 12px', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontSize:'0.875rem', fontFamily:FONT, outline:'none', boxSizing:'border-box' }} />
                <button type="button" onClick={()=>setShowPw(v=>!v)}
                  style={{ position:'absolute', right:'12px', top:'30px', background:'none', border:'none', cursor:'pointer', color:'#94a3b8', padding:'2px' }}>
                  {showPw ? <EyeOff size={15}/> : <Eye size={15}/>}
                </button>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'14px', marginBottom:'24px' }}>
                <div>
                  <label style={{ fontSize:'0.75rem', fontWeight:700, color:'#374151', display:'block', marginBottom:'5px' }}>Role</label>
                  <select value={createForm.role} onChange={e=>setCreateForm(f=>({...f,role:e.target.value}))}
                    style={{ width:'100%', padding:'9px 12px', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontSize:'0.875rem', fontFamily:FONT, outline:'none', background:'white', cursor:'pointer' }}>
                    <option value="client">Client</option>
                    <option value="advisor">Advisor</option>
                    <option value="mca">MCA</option>
                    <option value="super_admin">Super Admin</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize:'0.75rem', fontWeight:700, color:'#374151', display:'block', marginBottom:'5px' }}>Status</label>
                  <select value={createForm.status} onChange={e=>setCreateForm(f=>({...f,status:e.target.value}))}
                    style={{ width:'100%', padding:'9px 12px', border:'1.5px solid #e2e8f0', borderRadius:'10px', fontSize:'0.875rem', fontFamily:FONT, outline:'none', background:'white', cursor:'pointer' }}>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div style={{ display:'flex', gap:'10px' }}>
                <button type="button" onClick={()=>{ setShowCreate(false); setCreateForm(BLANK_CREATE) }}
                  style={{ flex:1, padding:'11px', borderRadius:'10px', border:'1.5px solid #e2e8f0', background:'white', color:'#64748b', fontWeight:700, fontSize:'0.875rem', fontFamily:FONT, cursor:'pointer' }}>
                  Cancel
                </button>
                <button type="submit" disabled={creating}
                  style={{ flex:2, padding:'11px', borderRadius:'10px', border:'none', background:'linear-gradient(135deg,#0ea5e9,#6366f1)', color:'white', fontWeight:800, fontSize:'0.875rem', fontFamily:FONT, cursor:creating?'not-allowed':'pointer', opacity:creating?0.7:1, display:'flex', alignItems:'center', justifyContent:'center', gap:'8px' }}>
                  <UserPlus size={15}/>{creating ? 'Creating…' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* HERO */}
      <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#6366f1 100%)', borderRadius:'20px', padding:'28px 32px', marginBottom:'24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'160px', height:'160px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
        <div style={{ position:'relative', zIndex:1, display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:'20px' }}>
          <div>
            <div style={{ fontSize:'0.7rem', fontWeight:700, color:'rgba(255,255,255,0.45)', letterSpacing:'0.12em', marginBottom:'6px' }}>USER MANAGEMENT</div>
            <h1 style={{ fontSize:'1.75rem', fontWeight:900, color:'white', letterSpacing:'-0.02em', marginBottom:'4px' }}>All Users</h1>
            <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.875rem' }}>Manage roles, statuses and access for {allUsers.length} registered account{allUsers.length !== 1 ? 's' : ''}</p>
          </div>
          <button onClick={()=>setShowCreate(true)}
            style={{ display:'flex', alignItems:'center', gap:'8px', padding:'11px 20px', background:'rgba(255,255,255,0.12)', border:'1px solid rgba(255,255,255,0.2)', borderRadius:'12px', color:'white', fontWeight:700, fontSize:'0.875rem', fontFamily:FONT, cursor:'pointer', flexShrink:0, backdropFilter:'blur(8px)', transition:'all 0.18s' }}
            onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.2)'}
            onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.12)'}>
            <UserPlus size={16}/> New User
          </button>
        </div>
      </div>

      {/* STAT CARDS */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))', gap:'12px', marginBottom:'20px' }}>
        {statCards.map(c => {
          const Icon = c.icon
          return (
            <div key={c.label} style={{ background:'white', borderRadius:'14px', padding:'18px', border:'1px solid #e2e8f0', transition:'all 0.2s', cursor:'default' }}
              onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 24px rgba(0,0,0,0.08)' }}
              onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none' }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'12px' }}>
                <div style={{ width:'36px', height:'36px', borderRadius:'10px', background:c.grad, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:`0 4px 8px rgba(0,0,0,0.15)` }}>
                  <Icon size={16} style={{ color:'white' }} />
                </div>
              </div>
              <div style={{ fontSize:'1.8rem', fontWeight:900, color:'#0f172a', lineHeight:1, marginBottom:'3px' }}>{c.value}</div>
              <div style={{ fontSize:'0.75rem', color:'#64748b', fontWeight:600 }}>{c.label}</div>
            </div>
          )
        })}
      </div>

      {/* FILTERS */}
      <div style={{ display:'flex', gap:'10px', marginBottom:'16px', flexWrap:'wrap', alignItems:'center' }}>
        <div style={{ position:'relative', flex:1, minWidth:'220px' }}>
          <Search size={15} style={{ position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)', color:'#94a3b8' }} />
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name or email…"
            style={{ width:'100%', padding:'9px 12px 9px 36px', borderRadius:'10px', border:'1px solid #e2e8f0', fontFamily:FONT, fontSize:'0.875rem', outline:'none', boxSizing:'border-box', background:'white' }} />
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:'6px', padding:'8px 14px', background:'white', borderRadius:'10px', border:'1px solid #e2e8f0' }}>
          <Filter size={13} style={{ color:'#94a3b8' }} />
          <select value={filterRole} onChange={e=>setFilterRole(e.target.value)} style={{ border:'none', outline:'none', fontFamily:FONT, fontSize:'0.85rem', color:'#374151', background:'transparent', cursor:'pointer' }}>
            <option value="all">All Roles</option>
            <option value="super_admin">Super Admin</option>
            <option value="mca">MCA</option>
            <option value="advisor">Advisor</option>
            <option value="client">Client</option>
          </select>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:'6px', padding:'8px 14px', background:'white', borderRadius:'10px', border:'1px solid #e2e8f0' }}>
          <select value={filterStatus} onChange={e=>setFilterStatus(e.target.value)} style={{ border:'none', outline:'none', fontFamily:FONT, fontSize:'0.85rem', color:'#374151', background:'transparent', cursor:'pointer' }}>
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div style={{ fontSize:'0.8rem', color:'#94a3b8', marginLeft:'auto' }}>{filtered.length} of {allUsers.length} users</div>
      </div>

      {/* TABLE */}
      <div style={{ background:'white', borderRadius:'16px', border:'1px solid #e2e8f0', overflow:'hidden', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ background:'#f8fafc' }}>
                {['User','Email','Role','Status','Joined','Actions'].map(h => (
                  <th key={h} style={{ padding:'13px 16px', textAlign:'left', fontSize:'0.7rem', fontWeight:700, color:'#94a3b8', letterSpacing:'0.06em', textTransform:'uppercase', borderBottom:'1px solid #f1f5f9', whiteSpace:'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} style={{ padding:'60px', textAlign:'center' }}>
                  <UsersIcon size={40} style={{ color:'#e2e8f0', margin:'0 auto 12px' }} />
                  <p style={{ color:'#94a3b8', fontSize:'0.875rem' }}>No users found</p>
                </td></tr>
              ) : filtered.map((u, i) => {
                const isEditing = editingId === u._id
                const rm = ROLE_META[u.role] || { label:u.role, bg:'#f1f5f9', color:'#64748b', grad:'#94a3b8', ring:'#e2e8f0' }
                const sm = STATUS_META[u.status] || STATUS_META.inactive
                return (
                  <tr key={u._id} style={{ borderBottom:'1px solid #f8fafc', background: i%2===0?'white':'#fafbfc', transition:'background 0.12s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='#f0f9ff'}
                    onMouseLeave={e=>e.currentTarget.style.background=i%2===0?'white':'#fafbfc'}>

                    {/* USER CELL */}
                    <td style={{ padding:'13px 16px' }}>
                      {isEditing ? (
                        <div style={{ display:'flex', gap:'6px' }}>
                          <input value={editForm.firstName} onChange={e=>setEditForm(f=>({...f,firstName:e.target.value}))} placeholder="First" style={inp} />
                          <input value={editForm.lastName}  onChange={e=>setEditForm(f=>({...f,lastName:e.target.value}))}  placeholder="Last"  style={inp} />
                        </div>
                      ) : (
                        <div style={{ display:'flex', alignItems:'center', gap:'11px' }}>
                          <div style={{ width:'36px', height:'36px', borderRadius:'10px', background:rm.grad, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, boxShadow:`0 2px 6px ${rm.color}30` }}>
                            <span style={{ color:'white', fontSize:'0.75rem', fontWeight:800 }}>{getInitials(u)}</span>
                          </div>
                          <div>
                            <div style={{ fontWeight:700, fontSize:'0.875rem', color:'#0f172a' }}>{u.firstName} {u.lastName}</div>
                            {u.phone && <div style={{ fontSize:'0.72rem', color:'#94a3b8' }}>{u.phone}</div>}
                          </div>
                        </div>
                      )}
                    </td>

                    <td style={{ padding:'13px 16px', fontSize:'0.82rem', color:'#475569' }}>{u.email}</td>

                    {/* ROLE */}
                    <td style={{ padding:'13px 16px' }}>
                      {isEditing ? (
                        <select value={editForm.role} onChange={e=>setEditForm(f=>({...f,role:e.target.value}))} style={sel}>
                          <option value="super_admin">Super Admin</option>
                          <option value="mca">MCA</option>
                          <option value="advisor">Advisor</option>
                          <option value="client">Client</option>
                        </select>
                      ) : (
                        <span style={{ padding:'4px 12px', borderRadius:'20px', fontSize:'0.72rem', fontWeight:700, background:rm.bg, color:rm.color, whiteSpace:'nowrap' }}>{rm.label}</span>
                      )}
                    </td>

                    {/* STATUS */}
                    <td style={{ padding:'13px 16px' }}>
                      {isEditing ? (
                        <select value={editForm.status} onChange={e=>setEditForm(f=>({...f,status:e.target.value}))} style={sel}>
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      ) : (
                        <div style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                          <div style={{ width:'7px', height:'7px', borderRadius:'50%', background:sm.dot }} />
                          <span style={{ padding:'3px 10px', borderRadius:'20px', fontSize:'0.72rem', fontWeight:700, background:sm.bg, color:sm.color }}>{u.status}</span>
                        </div>
                      )}
                    </td>

                    <td style={{ padding:'13px 16px', fontSize:'0.78rem', color:'#94a3b8', whiteSpace:'nowrap' }}>
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}) : '—'}
                    </td>

                    <td style={{ padding:'13px 16px' }}>
                      <div style={{ display:'flex', gap:'5px', alignItems:'center' }}>
                        {isEditing ? (
                          <>
                            <button onClick={()=>saveEdit(u)} style={{ padding:'6px 12px', background:'linear-gradient(135deg,#22c55e,#16a34a)', color:'white', border:'none', borderRadius:'7px', cursor:'pointer', display:'flex', alignItems:'center', gap:'4px', fontSize:'0.78rem', fontWeight:700 }}>
                              <Check size={12}/> Save
                            </button>
                            <button onClick={()=>setEditingId(null)} style={{ padding:'6px 9px', background:'#f1f5f9', color:'#64748b', border:'none', borderRadius:'7px', cursor:'pointer' }}><X size={13}/></button>
                          </>
                        ) : (
                          <>
                            <button onClick={()=>startEdit(u)} style={{ padding:'6px 9px', background:'#e0f2fe', color:'#0369a1', border:'none', borderRadius:'7px', cursor:'pointer', display:'flex', alignItems:'center', gap:'3px', fontSize:'0.78rem', fontWeight:600 }}>
                              <Edit2 size={12}/> Edit
                            </button>
                            {confirmDelete === u._id ? (
                              <>
                                <button onClick={()=>handleDelete(u)} style={{ padding:'6px 10px', background:'#fef2f2', color:'#dc2626', border:'1px solid #fca5a5', borderRadius:'7px', cursor:'pointer', fontSize:'0.75rem', fontWeight:700 }}>Confirm</button>
                                <button onClick={()=>setConfirmDelete(null)} style={{ padding:'6px 8px', background:'#f1f5f9', color:'#64748b', border:'none', borderRadius:'7px', cursor:'pointer' }}><X size={12}/></button>
                              </>
                            ) : (
                              <button onClick={()=>setConfirmDelete(u._id)} style={{ padding:'6px 8px', background:'#fef2f2', color:'#dc2626', border:'none', borderRadius:'7px', cursor:'pointer' }}><Trash2 size={13}/></button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div style={{ padding:'12px 20px', borderTop:'1px solid #f1f5f9', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <span style={{ fontSize:'0.78rem', color:'#94a3b8' }}>Showing {filtered.length} of {allUsers.length} users</span>
          <div style={{ display:'flex', gap:'6px' }}>
            {Object.entries(ROLE_META).map(([k,v]) => (
              <span key={k} style={{ padding:'2px 8px', borderRadius:'12px', fontSize:'0.68rem', fontWeight:700, background:v.bg, color:v.color }}>{v.label}: {allUsers.filter(u=>u.role===k).length}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Users
