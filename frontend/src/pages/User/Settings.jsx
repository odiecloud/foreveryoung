import React, { useState, useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { useUpdateUser } from '../../hooks/useConvex'
import { toast } from 'react-toastify'
import { Edit2, X, Check, User, Mail, Phone, Globe, MapPin, FileText } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const UserSettings = () => {
  const { user: currentUser } = useContext(AuthContext)
  const updateUser = useUpdateUser()
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    firstName: currentUser?.firstName || '',
    lastName: currentUser?.lastName || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    country: currentUser?.country || '',
    city: currentUser?.city || '',
    bio: currentUser?.bio || '',
  })
  const [loading, setLoading] = useState(false)

  const handleInputChange = (field, value) => {
    setEditForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSaveChanges = async () => {
    if (!currentUser?._id) {
      toast.error('User ID not found', { position: 'top-right' })
      return
    }

    setLoading(true)
    try {
      await updateUser({
        id: currentUser._id,
        firstName: editForm.firstName,
        lastName: editForm.lastName,
        phone: editForm.phone,
        country: editForm.country,
        city: editForm.city,
        bio: editForm.bio,
      })
      toast.success('✓ Profile updated successfully!', { position: 'top-right' })
      setIsEditing(false)
    } catch (err) {
      toast.error('Error updating profile: ' + err.message, { position: 'top-right' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.7rem', fontWeight: 900, color: '#0c1f32', marginBottom: '24px', fontFamily: FONT }}>
        My Profile
      </h2>

      <div style={{
        background: 'white',
        padding: '32px',
        borderRadius: '16px',
        border: '2px solid rgba(14,165,233,0.12)',
        maxWidth: '600px'
      }}>
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0c1f32', marginBottom: '16px', fontFamily: FONT, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            My Information
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  fontFamily: FONT,
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <Edit2 style={{ width: '16px', height: '16px' }} />
                Edit Profile
              </button>
            )}
          </h3>

          {/* Name Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', fontWeight: 700, color: '#587089', marginBottom: '6px', fontFamily: FONT }}>
                <User style={{ width: '16px', height: '16px', color: '#0ea5e9' }} />
                First Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '1px solid #e0f2fe',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    fontFamily: FONT,
                    boxSizing: 'border-box',
                    background: 'white',
                    color: '#0c1f32'
                  }}
                />
              ) : (
                <div style={{
                  padding: '10px 12px',
                  background: '#f9fafb',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontFamily: FONT,
                  color: '#0c1f32',
                  fontWeight: 500
                }}>
                  {editForm.firstName || 'Not provided'}
                </div>
              )}
            </div>

            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', fontWeight: 700, color: '#587089', marginBottom: '6px', fontFamily: FONT }}>
                <User style={{ width: '16px', height: '16px', color: '#0ea5e9' }} />
                Last Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '1px solid #e0f2fe',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    fontFamily: FONT,
                    boxSizing: 'border-box',
                    background: 'white',
                    color: '#0c1f32'
                  }}
                />
              ) : (
                <div style={{
                  padding: '10px 12px',
                  background: '#f9fafb',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontFamily: FONT,
                  color: '#0c1f32',
                  fontWeight: 500
                }}>
                  {editForm.lastName || 'Not provided'}
                </div>
              )}
            </div>
          </div>

          {/* Email */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', fontWeight: 700, color: '#587089', marginBottom: '6px', fontFamily: FONT }}>
              <Mail style={{ width: '16px', height: '16px', color: '#0ea5e9' }} />
              Email (read-only)
            </label>
            <div style={{
              padding: '10px 12px',
              background: '#f9fafb',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontFamily: FONT,
              color: '#0c1f32',
              fontWeight: 500,
              border: '1px solid #e0f2fe'
            }}>
              {editForm.email}
            </div>
          </div>

          {/* Phone */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', fontWeight: 700, color: '#587089', marginBottom: '6px', fontFamily: FONT }}>
              <Phone style={{ width: '16px', height: '16px', color: '#0ea5e9' }} />
              Phone
            </label>
            {isEditing ? (
              <input
                type="tel"
                value={editForm.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="Enter your phone number"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #e0f2fe',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontFamily: FONT,
                  boxSizing: 'border-box',
                  background: 'white',
                  color: '#0c1f32'
                }}
              />
            ) : (
              <div style={{
                padding: '10px 12px',
                background: '#f9fafb',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontFamily: FONT,
                color: '#0c1f32',
                fontWeight: 500
              }}>
                {editForm.phone || 'Not provided'}
              </div>
            )}
          </div>

          {/* Location Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', fontWeight: 700, color: '#587089', marginBottom: '6px', fontFamily: FONT }}>
                <Globe style={{ width: '16px', height: '16px', color: '#0ea5e9' }} />
                Country
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.country}
                  onChange={(e) => handleInputChange('country', e.target.value)}
                  placeholder="e.g. United States"
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '1px solid #e0f2fe',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    fontFamily: FONT,
                    boxSizing: 'border-box',
                    background: 'white',
                    color: '#0c1f32'
                  }}
                />
              ) : (
                <div style={{
                  padding: '10px 12px',
                  background: '#f9fafb',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontFamily: FONT,
                  color: '#0c1f32',
                  fontWeight: 500
                }}>
                  {editForm.country || 'Not provided'}
                </div>
              )}
            </div>

            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', fontWeight: 700, color: '#587089', marginBottom: '6px', fontFamily: FONT }}>
                <MapPin style={{ width: '16px', height: '16px', color: '#0ea5e9' }} />
                City
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={editForm.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  placeholder="e.g. New York"
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    border: '1px solid #e0f2fe',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    fontFamily: FONT,
                    boxSizing: 'border-box',
                    background: 'white',
                    color: '#0c1f32'
                  }}
                />
              ) : (
                <div style={{
                  padding: '10px 12px',
                  background: '#f9fafb',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontFamily: FONT,
                  color: '#0c1f32',
                  fontWeight: 500
                }}>
                  {editForm.city || 'Not provided'}
                </div>
              )}
            </div>
          </div>

          {/* Bio */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.875rem', fontWeight: 700, color: '#587089', marginBottom: '6px', fontFamily: FONT }}>
              <FileText style={{ width: '16px', height: '16px', color: '#0ea5e9' }} />
              Bio
            </label>
            {isEditing ? (
              <textarea
                value={editForm.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                placeholder="Tell us about yourself..."
                rows={3}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  border: '1px solid #e0f2fe',
                  borderRadius: '8px',
                  fontSize: '0.9rem',
                  fontFamily: FONT,
                  boxSizing: 'border-box',
                  background: 'white',
                  color: '#0c1f32',
                  resize: 'vertical'
                }}
              />
            ) : (
              <div style={{
                padding: '10px 12px',
                background: '#f9fafb',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontFamily: FONT,
                color: '#0c1f32',
                fontWeight: 500,
                minHeight: '60px',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
              }}>
                {editForm.bio || 'Not provided'}
              </div>
            )}
          </div>
        </div>

        {isEditing && (
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', paddingTop: '16px', borderTop: '1px solid rgba(14,165,233,0.1)' }}>
            <button
              onClick={() => {
                setIsEditing(false)
                setEditForm({
                  firstName: currentUser?.firstName || '',
                  lastName: currentUser?.lastName || '',
                  email: currentUser?.email || '',
                  phone: currentUser?.phone || '',
                  country: currentUser?.country || '',
                  city: currentUser?.city || '',
                  bio: currentUser?.bio || '',
                })
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 20px',
                background: '#e0f2fe',
                color: '#0369a1',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.9rem',
                fontFamily: FONT,
                transition: 'all 0.3s ease'
              }}
            >
              <X style={{ width: '16px', height: '16px' }} />
              Cancel
            </button>
            <button
              onClick={handleSaveChanges}
              disabled={loading}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 20px',
                background: loading ? '#bfdbfe' : 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontWeight: 600,
                fontSize: '0.9rem',
                fontFamily: FONT,
                transition: 'all 0.3s ease'
              }}
            >
              <Check style={{ width: '16px', height: '16px' }} />
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default UserSettings
