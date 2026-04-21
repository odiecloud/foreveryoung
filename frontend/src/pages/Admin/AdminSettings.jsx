import React, { useState, useMemo, memo } from 'react'
import { useUsers, useDeleteUser, useRehashPasswords } from '../../hooks/useConvex'
import { useAuth } from '../../hooks/useAuth'
import { toast } from 'react-toastify'
import { Mail, Shield, Trash2, Edit2, X, Check, User, Users, Info, Lock } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const AdminSettings = memo(() => {
  const { user: currentUser, logout } = useAuth()
  const allUsersRaw = useUsers() ?? []
  const allUsers = useMemo(() => allUsersRaw, [allUsersRaw])
  const deleteUser = useDeleteUser()
  const rehashPasswords = useRehashPasswords()
  const [rehashing, setRehashing] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [activeTab, setActiveTab] = useState('profile')
  const [filterRole, setFilterRole] = useState('all')

  const users = useMemo(() => filterRole === 'all' ? allUsers : allUsers.filter(u => u.role === filterRole), [filterRole, allUsers])

  const handleEditStart = (user) => {
    setEditingUser(user._id)
    setEditForm({
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      email: user.email || '',
    })
  }

  const handleEditCancel = () => {
    setEditingUser(null)
    setEditForm({})
  }

  const handleDeleteUser = async (userId, userName) => {
    if (userId === currentUser._id) {
      toast.warning('Cannot delete your own account', { position: 'top-right' })
      return
    }

    if (!window.confirm(`Delete user "${userName}"? All their bookings will be cancelled. This cannot be undone.`)) {
      return
    }

    try {
      await deleteUser({ id: userId })
      toast.success(`User "${userName}" deleted successfully.`, { position: 'top-right' })
    } catch (err) {
      toast.error('Error deleting user: ' + err.message, { position: 'top-right' })
    }
  }

  const initials = `${currentUser?.firstName?.[0]??''}${currentUser?.lastName?.[0]??''}`.toUpperCase() || 'A'
  const ROLE_META = {
    super_admin: { label:'Super Admin', bg:'#fee2e2', color:'#dc2626', grad:'linear-gradient(135deg,#ef4444,#dc2626)' },
    mca:         { label:'MCA',         bg:'#ede9fe', color:'#7c3aed', grad:'linear-gradient(135deg,#8b5cf6,#7c3aed)' },
    advisor:     { label:'Advisor',     bg:'#dcfce7', color:'#16a34a', grad:'linear-gradient(135deg,#22c55e,#16a34a)' },
    client:      { label:'Client',      bg:'#e0f2fe', color:'#0369a1', grad:'linear-gradient(135deg,#0ea5e9,#0369a1)' },
  }

  const TABS = [
    { id:'profile',  label:'My Profile',  icon: User   },
    { id:'users',    label:'All Users',   icon: Users  },
    { id:'security', label:'Security',    icon: Lock   },
  ]

  return (
    <div style={{ fontFamily: FONT }}>

      {/* HERO */}
      <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#7c3aed 100%)', borderRadius:'20px', padding:'28px 32px', marginBottom:'24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'160px', height:'160px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
        <div style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', gap:'20px' }}>
          <div style={{ width:'56px', height:'56px', borderRadius:'14px', background:'linear-gradient(135deg,#8b5cf6,#7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, boxShadow:'0 8px 20px rgba(109,40,217,0.35)' }}>
            <span style={{ color:'white', fontSize:'1.1rem', fontWeight:900 }}>{initials}</span>
          </div>
          <div>
            <div style={{ fontSize:'0.7rem', fontWeight:700, color:'rgba(255,255,255,0.45)', letterSpacing:'0.12em', marginBottom:'4px' }}>SETTINGS</div>
            <h1 style={{ fontSize:'1.6rem', fontWeight:900, color:'white', letterSpacing:'-0.02em', marginBottom:'2px' }}>{currentUser?.firstName} {currentUser?.lastName}</h1>
            <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.82rem' }}>{currentUser?.email} · {currentUser?.role === 'super_admin' ? 'Super Admin' : currentUser?.role}</p>
          </div>
        </div>
      </div>

      {/* PILL TABS */}
      <div style={{ display:'flex', gap:'4px', background:'white', padding:'4px', borderRadius:'14px', border:'1px solid #e2e8f0', marginBottom:'20px', width:'fit-content' }}>
        {TABS.map(tab => {
          const Icon = tab.icon
          return (
            <button key={tab.id} onClick={()=>setActiveTab(tab.id)}
              style={{ padding:'9px 20px', borderRadius:'10px', border:'none', cursor:'pointer', fontFamily:FONT, fontSize:'0.85rem', fontWeight:700, display:'flex', alignItems:'center', gap:'7px', transition:'all 0.18s',
                background: activeTab===tab.id ? 'linear-gradient(135deg,#0f172a,#1e3a5f)' : 'transparent',
                color: activeTab===tab.id ? 'white' : '#64748b' }}>
              <Icon size={14}/>{tab.label}
            </button>
          )
        })}
      </div>

      {/* PROFILE TAB */}
      {activeTab === 'profile' && (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'16px', maxWidth:'820px' }}>
          {/* Avatar Card */}
          <div style={{ background:'white', borderRadius:'16px', padding:'28px', border:'1px solid #e2e8f0', textAlign:'center' }}>
            <div style={{ width:'72px', height:'72px', borderRadius:'18px', background:'linear-gradient(135deg,#8b5cf6,#7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px', boxShadow:'0 8px 24px rgba(109,40,217,0.3)' }}>
              <span style={{ color:'white', fontSize:'1.5rem', fontWeight:900 }}>{initials}</span>
            </div>
            <h2 style={{ fontSize:'1.1rem', fontWeight:800, color:'#0f172a', marginBottom:'4px' }}>{currentUser?.firstName} {currentUser?.lastName}</h2>
            <p style={{ color:'#64748b', fontSize:'0.82rem', marginBottom:'12px' }}>{currentUser?.email}</p>
            <span style={{ padding:'4px 14px', borderRadius:'20px', fontSize:'0.75rem', fontWeight:700,
              background: (ROLE_META[currentUser?.role]||ROLE_META.client).bg,
              color: (ROLE_META[currentUser?.role]||ROLE_META.client).color }}>
              {ROLE_META[currentUser?.role]?.label || currentUser?.role}
            </span>
          </div>

          {/* Detail Card */}
          <div style={{ background:'white', borderRadius:'16px', padding:'28px', border:'1px solid #e2e8f0' }}>
            <h3 style={{ fontSize:'0.85rem', fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'20px' }}>Account Details</h3>
            {[
              { label:'First Name', value: currentUser?.firstName },
              { label:'Last Name',  value: currentUser?.lastName },
              { label:'Email',      value: currentUser?.email },
              { label:'Role',       value: ROLE_META[currentUser?.role]?.label || currentUser?.role },
            ].map(f => (
              <div key={f.label} style={{ marginBottom:'16px' }}>
                <div style={{ fontSize:'0.72rem', fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.04em', marginBottom:'5px' }}>{f.label}</div>
                <div style={{ padding:'10px 14px', background:'#f8fafc', borderRadius:'10px', fontSize:'0.875rem', fontWeight:600, color:'#0f172a', border:'1px solid #f1f5f9' }}>{f.value || '—'}</div>
              </div>
            ))}
            <p style={{ fontSize:'0.78rem', color:'#94a3b8', marginTop:'8px', display:'flex', alignItems:'center', gap:'5px' }}>
              <Info size={13}/> To edit your profile, contact the platform administrator.
            </p>
          </div>
        </div>
      )}

      {/* USERS MANAGEMENT TAB */}
      {activeTab === 'users' && (
        <div>
          <div style={{ display:'flex', gap:'10px', marginBottom:'16px', alignItems:'center' }}>
            <div style={{ display:'flex', gap:'4px', background:'white', padding:'4px', borderRadius:'10px', border:'1px solid #e2e8f0' }}>
              {['all','super_admin','advisor','client'].map(r => (
                <button key={r} onClick={()=>setFilterRole(r)}
                  style={{ padding:'5px 12px', borderRadius:'7px', border:'none', cursor:'pointer', fontFamily:FONT, fontSize:'0.78rem', fontWeight:700, transition:'all 0.15s',
                    background: filterRole===r ? 'linear-gradient(135deg,#0f172a,#1e3a5f)' : 'transparent',
                    color: filterRole===r ? 'white' : '#64748b' }}>
                  {r === 'all' ? 'All' : (ROLE_META[r]?.label || r)}
                </button>
              ))}
            </div>
            <span style={{ fontSize:'0.78rem', color:'#94a3b8', marginLeft:'auto' }}>{users.length} user{users.length!==1?'s':''}</span>
          </div>

          <div style={{ background:'white', borderRadius:'16px', border:'1px solid #e2e8f0', overflow:'hidden', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr style={{ background:'#f8fafc' }}>
                  {['User','Email','Role','Status','Actions'].map(h=>(
                    <th key={h} style={{ padding:'12px 16px', textAlign:'left', fontSize:'0.68rem', fontWeight:700, color:'#94a3b8', letterSpacing:'0.06em', textTransform:'uppercase', borderBottom:'1px solid #f1f5f9' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr><td colSpan={5} style={{ padding:'40px', textAlign:'center', color:'#94a3b8', fontSize:'0.875rem' }}>No users found.</td></tr>
                ) : users.map((u, i) => {
                  const rm = ROLE_META[u.role] || ROLE_META.client
                  const uInitials = `${u.firstName?.[0]??''}${u.lastName?.[0]??''}`.toUpperCase() || '?'
                  return (
                    <tr key={u._id} style={{ borderBottom:'1px solid #f8fafc', background:i%2===0?'white':'#fafbfc', transition:'background 0.12s' }}
                      onMouseEnter={e=>e.currentTarget.style.background='#faf5ff'}
                      onMouseLeave={e=>e.currentTarget.style.background=i%2===0?'white':'#fafbfc'}>
                      <td style={{ padding:'12px 16px' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                          <div style={{ width:'34px', height:'34px', borderRadius:'9px', background:rm.grad, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                            <span style={{ color:'white', fontSize:'0.7rem', fontWeight:800 }}>{uInitials}</span>
                          </div>
                          <div>
                            <div style={{ fontWeight:700, fontSize:'0.875rem', color:'#0f172a' }}>{u.firstName} {u.lastName}</div>
                            {u._id === currentUser?._id && <div style={{ fontSize:'0.68rem', color:'#8b5cf6', fontWeight:700 }}>● You</div>}
                          </div>
                        </div>
                      </td>
                      <td style={{ padding:'12px 16px', fontSize:'0.82rem', color:'#475569' }}>{u.email}</td>
                      <td style={{ padding:'12px 16px' }}>
                        <span style={{ padding:'3px 10px', borderRadius:'20px', fontSize:'0.72rem', fontWeight:700, background:rm.bg, color:rm.color }}>{rm.label}</span>
                      </td>
                      <td style={{ padding:'12px 16px' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:'5px' }}>
                          <div style={{ width:'7px', height:'7px', borderRadius:'50%', background: u.status==='active'?'#22c55e':'#ef4444' }} />
                          <span style={{ fontSize:'0.75rem', color:'#64748b', fontWeight:600 }}>{u.status||'active'}</span>
                        </div>
                      </td>
                      <td style={{ padding:'12px 16px' }}>
                        {u._id !== currentUser?._id ? (
                          <button onClick={()=>handleDeleteUser(u._id,`${u.firstName} ${u.lastName}`)}
                            style={{ padding:'6px 10px', background:'#fef2f2', color:'#dc2626', border:'none', borderRadius:'7px', cursor:'pointer', display:'flex', alignItems:'center', gap:'4px', fontSize:'0.75rem', fontWeight:700 }}>
                            <Trash2 size={12}/> Delete
                          </button>
                        ) : (
                          <span style={{ fontSize:'0.75rem', color:'#8b5cf6', fontWeight:700, fontStyle:'italic' }}>You</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SECURITY TAB */}
      {activeTab === 'security' && (
        <div style={{ maxWidth:'600px' }}>
          <div style={{ background:'white', borderRadius:'16px', border:'1px solid #e2e8f0', overflow:'hidden', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
            <div style={{ background:'linear-gradient(135deg,#f8fafc,#f1f5f9)', padding:'20px 24px', borderBottom:'1px solid #e2e8f0' }}>
              <h2 style={{ fontSize:'1rem', fontWeight:800, color:'#0f172a' }}>Security Settings</h2>
              <p style={{ color:'#64748b', fontSize:'0.82rem', marginTop:'2px' }}>Manage password security for all platform accounts.</p>
            </div>
            <div style={{ padding:'24px' }}>
              <div style={{ display:'flex', alignItems:'flex-start', gap:'16px', padding:'20px', background:'#fffbeb', borderRadius:'12px', border:'1px solid #fcd34d', marginBottom:'0' }}>
                <div style={{ width:'44px', height:'44px', borderRadius:'10px', background:'linear-gradient(135deg,#f59e0b,#d97706)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, boxShadow:'0 4px 10px rgba(217,119,6,0.3)' }}>
                  <Lock size={18} style={{ color:'white' }} />
                </div>
                <div style={{ flex:1 }}>
                  <h3 style={{ fontWeight:800, color:'#0f172a', marginBottom:'6px', fontSize:'0.95rem' }}>Migrate Plain-Text Passwords</h3>
                  <p style={{ color:'#64748b', fontSize:'0.82rem', marginBottom:'16px', lineHeight:1.7 }}>
                    Upgrades existing accounts storing passwords in plain text to PBKDF2 hashed format (100,000 iterations, SHA-256). New registrations are already hashed automatically. Run this once after deploying the security update.
                  </p>
                  <button
                    onClick={async () => {
                      setRehashing(true)
                      try {
                        const result = await rehashPasswords({})
                        toast.success(`Migration complete — ${result.rehashed} account(s) upgraded.`)
                      } catch (err) {
                        toast.error('Migration failed: ' + err.message)
                      } finally {
                        setRehashing(false)
                      }
                    }}
                    disabled={rehashing}
                    style={{ padding:'10px 22px', background: rehashing?'#e2e8f0':'linear-gradient(135deg,#f59e0b,#d97706)', color: rehashing?'#94a3b8':'white', border:'none', borderRadius:'10px', fontWeight:700, fontSize:'0.875rem', cursor: rehashing?'not-allowed':'pointer', fontFamily:FONT, boxShadow: rehashing?'none':'0 4px 12px rgba(217,119,6,0.3)' }}>
                    {rehashing ? 'Migrating…' : 'Run Password Migration'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
})

AdminSettings.displayName = 'AdminSettings'

export default AdminSettings
