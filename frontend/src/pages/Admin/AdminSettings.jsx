import React, { useState, useMemo, memo } from 'react'
import { useUsers, useDeleteUser } from '../../hooks/useConvex'
import { useAuth } from '../../hooks/useAuth'
import { toast } from 'react-toastify'
import { Mail, Shield, Trash2, Edit2, X, Check, User, Users, Info } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const AdminSettings = memo(() => {
  const { user: currentUser, logout } = useAuth()
  const allUsersRaw = useUsers() ?? []
  const allUsers = useMemo(() => allUsersRaw, [allUsersRaw])
  const deleteUser = useDeleteUser()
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

  return (
    <div>
      {/* TABS */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', borderBottom: '2px solid rgba(14,165,233,0.1)', paddingBottom: '0' }}>
        {[
          { id: 'profile', label: 'My Profile', icon: User },
          { id: 'users', label: 'Users Management', icon: Users }
        ].map(tab => {
          const IconComponent = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '12px 20px',
                background: 'none',
                border: 'none',
                borderBottom: activeTab === tab.id ? '3px solid #0369a1' : 'none',
                color: activeTab === tab.id ? '#0369a1' : '#587089',
                fontWeight: activeTab === tab.id ? 700 : 500,
                cursor: 'pointer',
                fontSize: '0.95rem',
                fontFamily: FONT,
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <IconComponent style={{ width: '18px', height: '18px' }} />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* PROFILE TAB */}
      {activeTab === 'profile' && (
        <div style={{
          background: 'white',
          padding: '32px',
          borderRadius: '16px',
          border: '2px solid rgba(14,165,233,0.12)',
          maxWidth: '500px'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '24px', fontFamily: FONT }}>
            Admin Profile
          </h2>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, color: '#587089', marginBottom: '6px', fontFamily: FONT }}>
              First Name
            </label>
            <input
              type="text"
              value={currentUser?.firstName || ''}
              disabled
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #e0f2fe',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontFamily: FONT,
                background: '#f9fafb',
                color: '#0c1f32',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, color: '#587089', marginBottom: '6px', fontFamily: FONT }}>
              Last Name
            </label>
            <input
              type="text"
              value={currentUser?.lastName || ''}
              disabled
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #e0f2fe',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontFamily: FONT,
                background: '#f9fafb',
                color: '#0c1f32',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, color: '#587089', marginBottom: '6px', fontFamily: FONT }}>
              Email
            </label>
            <input
              type="email"
              value={currentUser?.email || ''}
              disabled
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #e0f2fe',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontFamily: FONT,
                background: '#f9fafb',
                color: '#0c1f32',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 700, color: '#587089', marginBottom: '6px', fontFamily: FONT }}>
              Role
            </label>
            <div style={{
              padding: '10px 12px',
              border: '1px solid #e0f2fe',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontFamily: FONT,
              background: 'linear-gradient(135deg, #7dd3fc 0%, #0ea5e9 100%)',
              color: 'white',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <Shield style={{ width: '16px', height: '16px' }} />
              {currentUser?.role === 'super_admin' ? 'Super Admin' : 'Admin'}
            </div>
          </div>

          <p style={{ fontSize: '0.875rem', color: '#587089', fontFamily: FONT, marginTop: '24px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Info style={{ width: '16px', height: '16px', color: '#0ea5e9' }} />
            To edit your profile, please contact the platform administrator.
          </p>
        </div>
      )}

      {/* USERS MANAGEMENT TAB */}
      {activeTab === 'users' && (
        <div>
          <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT }}>
              Platform Users ({users.length})
            </h2>

            {/* Filter */}
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              style={{
                padding: '8px 12px',
                border: '1px solid #e0f2fe',
                borderRadius: '6px',
                fontSize: '0.9rem',
                fontFamily: FONT,
                background: 'white',
                cursor: 'pointer'
              }}
            >
              <option value="all">All Users</option>
              <option value="super_admin">Super Admins</option>
              <option value="user">Regular Users</option>
            </select>
          </div>

          {users.length > 0 ? (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: FONT, background: 'white', borderRadius: '12px', overflow: 'hidden' }}>
                <thead>
                  <tr style={{ background: '#f0f9ff', borderBottom: '2px solid rgba(14,165,233,0.15)' }}>
                    <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.875rem', fontWeight: 700, color: '#587089' }}>Name</th>
                    <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.875rem', fontWeight: 700, color: '#587089' }}>Email</th>
                    <th style={{ padding: '12px', textAlign: 'left', fontSize: '0.875rem', fontWeight: 700, color: '#587089' }}>Role</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontSize: '0.875rem', fontWeight: 700, color: '#587089' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id} style={{ borderBottom: '1px solid rgba(14,165,233,0.1)' }}>
                      <td style={{ padding: '12px', color: '#0c1f32', fontWeight: 600 }}>
                        {u.firstName} {u.lastName}
                      </td>
                      <td style={{ padding: '12px', color: '#587089', fontSize: '0.9rem' }}>
                        {u.email}
                      </td>
                      <td style={{ padding: '12px' }}>
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '4px 10px',
                          borderRadius: '6px',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          background: u.role === 'super_admin' ? 'rgba(125,211,252,0.2)' : 'rgba(226,232,240,0.5)',
                          color: u.role === 'super_admin' ? '#0369a1' : '#64748b'
                        }}>
                          <Shield style={{ width: '14px', height: '14px' }} />
                          {u.role === 'super_admin' ? 'Super Admin' : 'User'}
                        </span>
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        {u._id !== currentUser._id && (
                          <button
                            onClick={() => handleDeleteUser(u._id, `${u.firstName} ${u.lastName}`)}
                            style={{
                              padding: '6px 12px',
                              background: '#fee2e2',
                              color: '#991b1b',
                              border: 'none',
                              borderRadius: '6px',
                              cursor: 'pointer',
                              fontSize: '0.85rem',
                              fontWeight: 600,
                              fontFamily: FONT,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = '#fecaca'
                              e.currentTarget.style.transform = 'scale(1.05)'
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = '#fee2e2'
                              e.currentTarget.style.transform = 'scale(1)'
                            }}
                          >
                            <Trash2 style={{ width: '14px', height: '14px' }} />
                            Delete
                          </button>
                        )}
                        {u._id === currentUser._id && (
                          <span style={{ fontSize: '0.8rem', color: '#999', fontFamily: FONT, fontStyle: 'italic' }}>Current</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{
              padding: '32px',
              textAlign: 'center',
              background: 'white',
              borderRadius: '12px',
              border: '2px dashed rgba(14,165,233,0.15)'
            }}>
              <p style={{ color: '#587089', fontFamily: FONT }}>No users found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
})

AdminSettings.displayName = 'AdminSettings'

export default AdminSettings
