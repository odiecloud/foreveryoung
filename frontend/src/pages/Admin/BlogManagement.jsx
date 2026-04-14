import React, { useState, useRef, useMemo, memo } from 'react'
import { useQuery } from 'convex/react'
import { api } from '../../../../convex/_generated/api'
import { useCreateBlogPost, useUpdateBlogPost } from '../../hooks/useConvex'
import LoadingSpinner from '../../components/LoadingSpinner'
import { toast } from 'react-toastify'
import { Plus, Edit2, Trash2, Upload, X } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const inputStyle = {
  width: '100%', padding: '10px 12px', border: '1px solid #e0f2fe',
  borderRadius: '8px', fontSize: '0.9rem', fontFamily: FONT, boxSizing: 'border-box'
}
const labelStyle = {
  display: 'block', marginBottom: '8px', color: '#0c1f32',
  fontWeight: 600, fontSize: '0.9rem', fontFamily: FONT
}

const EMPTY_FORM = {
  title: '', slug: '', author: '', publishDate: '',
  category: 'destination_guides', tags: '', excerpt: '', content: '',
  authorName: '', authorEmail: '', featuredImage: '',
  status: 'draft', featured: false,
  metaTitle: '', metaDescription: '', keywords: '',
  ctaType: 'tour', ctaValue: '', ctaText: 'Explore Related Tour'
}

const BlogManagement = memo(() => {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState(null)
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [selectedBlogForDetails, setSelectedBlogForDetails] = useState(null)
  const [filter, setFilter] = useState('all')
  const fileInputRef = useRef(null)

  // Query ALL blog posts regardless of status for admin view
  const allBlogsRaw = useQuery(api.blogPosts.getAll, { status: 'all' }) ?? []
  const allBlogs = useMemo(() => allBlogsRaw, [allBlogsRaw])
  
  // Filter by status
  const blogs = useMemo(() => filter === 'all' ? allBlogs : allBlogs.filter(b => b.status === filter), [filter, allBlogs])

  const createBlog = useCreateBlogPost()
  const updateBlog = useUpdateBlogPost()

  const set = (field, value) => setFormData(prev => ({ ...prev, [field]: value }))

  // Compress and strip data URI prefix — store only raw base64 to stay under Convex 1MiB doc limit
  // Maintain quality between 600-900KB for best image quality
  const compressImage = (file) => new Promise((resolve) => {
    const TARGET_CHARS = 800 * 1024 // 800K chars ≈ 600KB raw bytes — good quality range
    const reader = new FileReader()
    reader.onloadend = () => {
      const img = new Image()
      img.onload = () => {
        const compress = (w, h, q) => {
          const canvas = document.createElement('canvas')
          canvas.width = w; canvas.height = h
          canvas.getContext('2d').drawImage(img, 0, 0, w, h)
          return canvas.toDataURL('image/jpeg', q)
        }
        // Larger max dimension for better quality
        const MAX_DIM = 1200
        let w = img.width, h = img.height
        if (w > MAX_DIM || h > MAX_DIM) {
          const r = Math.min(MAX_DIM / w, MAX_DIM / h)
          w = Math.round(w * r); h = Math.round(h * r)
        }
        // Start at higher quality
        let quality = 0.88
        let dataUrl = compress(w, h, quality)
        let b64 = dataUrl.split(',')[1]
        // Reduce quality gradually (less aggressive: 0.03 steps)
        while (b64.length > TARGET_CHARS && quality > 0.25) {
          quality = Math.round((quality - 0.03) * 100) / 100
          dataUrl = compress(w, h, quality)
          b64 = dataUrl.split(',')[1]
        }
        // Fallback: shrink dimensions to 75%
        if (b64.length > TARGET_CHARS && quality <= 0.25) {
          w = Math.round(w * 0.75); h = Math.round(h * 0.75)
          dataUrl = compress(w, h, 0.75)
          b64 = dataUrl.split(',')[1]
        }
        resolve({ dataUrl, b64, kb: Math.round(b64.length * 0.75 / 1024) })
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })

  const handleImageFile = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    try {
      const { dataUrl, b64, kb } = await compressImage(file)
      setImagePreview(dataUrl)        // full data URI for <img> preview
      set('featuredImage', b64)       // raw base64 only stored in Convex
      // Clear file input to allow re-selecting the same file if needed
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
      console.log(`Image processed: ${kb}KB`)
      toast.success(`Image compressed to ~${kb}KB ✓`, { position: 'top-right' })
    } catch (err) {
      console.error('Image processing error:', err)
      toast.error('Failed to process image', { position: 'top-right' })
    }
  }

  const resetForm = () => {
    setFormData(EMPTY_FORM)
    setImagePreview(null)
    setEditingId(null)
    setShowForm(false)
  }

  const handleDelete = async (blogId, blogTitle) => {
    if (!window.confirm(`Delete "${blogTitle}"? This cannot be undone.`)) return
    try {
      await updateBlog({ id: blogId, status: 'rejected' })
      toast.success(`Blog "${blogTitle}" deleted successfully!`, { position: 'top-right' })
    } catch (err) {
      toast.error('Error deleting blog: ' + err.message, { position: 'top-right' })
    }
  }

  const handleEdit = (blog) => {
    setEditingId(blog._id)
    setFormData({
      title: blog.title || '',
      slug: blog.slug || '',
      excerpt: blog.excerpt || '',
      content: blog.content || '',
      authorName: blog.authorName || '',
      authorEmail: blog.authorEmail || '',
      featuredImage: blog.featuredImage || '',
      status: blog.status || 'draft',
      featured: blog.featured || false,
      category: blog.category || 'destination_guides',
      tags: blog.tags || '',
      publishDate: blog.publishDate || '',
      metaTitle: blog.metaTitle || '',
      metaDescription: blog.metaDescription || '',
      keywords: blog.keywords || '',
      ctaType: blog.ctaType || 'tour',
      ctaValue: blog.ctaValue || '',
      ctaText: blog.ctaText || 'Explore Related Tour'
    })
    setImagePreview(blog.featuredImage ? (blog.featuredImage.startsWith('data:') || blog.featuredImage.startsWith('http') ? blog.featuredImage : `data:image/jpeg;base64,${blog.featuredImage}`) : null)
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.title || !formData.slug || !formData.content || !formData.authorName) {
      toast.warning('Please fill in all required fields.', { position: 'top-right' })
      return
    }
    setLoading(true)
    try {
      const imageUrl = formData.featuredImage || undefined
      const publishedAt = formData.publishDate ? new Date(formData.publishDate).getTime() : (formData.status === 'published' ? Date.now() : undefined)

      const blogData = {
        title: formData.title,
        slug: formData.slug,
        excerpt: formData.excerpt || undefined,
        content: formData.content,
        authorName: formData.authorName,
        authorEmail: formData.authorEmail || undefined,
        featuredImage: imageUrl,
        status: formData.status,
        featured: formData.featured,
        category: formData.category || 'destination_guides',
        tags: formData.tags || undefined,
        publishedAt: publishedAt,
        metaTitle: formData.metaTitle || undefined,
        metaDescription: formData.metaDescription || undefined,
        keywords: formData.keywords || undefined,
        ctaType: formData.ctaType || undefined,
        ctaValue: formData.ctaValue || undefined,
        ctaText: formData.ctaText || undefined
      }

      if (editingId) {
        console.log('Updating blog with image:', { imageUrl: imageUrl ? `${imageUrl.substring(0, 50)}...` : 'no image' })
        await updateBlog({ id: editingId, ...blogData })
        toast.success('Blog updated successfully', { position: 'top-right' })
      } else {
        await createBlog(blogData)
        toast.success('Blog created successfully', { position: 'top-right' })
      }
      resetForm()
    } catch (err) {
      console.error('Error saving blog:', err)
      toast.error('Error: ' + (err.message || 'Unknown error'), { position: 'top-right' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* HEADER */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#0c1f32', fontFamily: FONT }}>Blog Management</h1>
        <button
          onClick={() => { if (showForm) resetForm(); else setShowForm(true) }}
          style={{ padding: '12px 24px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem', fontFamily: FONT }}
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Cancel' : 'Create Blog Post'}
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <div style={{ background: 'white', padding: '28px', borderRadius: '12px', border: '2px solid rgba(14,165,233,0.15)', marginBottom: '28px', boxShadow: '0 4px 15px rgba(14,165,233,0.08)' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0c1f32', marginBottom: '24px', fontFamily: FONT }}>
            {editingId ? 'Edit Blog Post' : 'Create New Blog Post'}
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px' }}>

            {/* TITLE */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Title *</label>
              <input type="text" required value={formData.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Top 10 African Destinations" style={inputStyle} />
            </div>

            {/* SLUG */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Slug *</label>
              <input type="text" required value={formData.slug}
                onChange={e => set('slug', e.target.value)}
                onBlur={() => { if (!formData.slug && formData.title) set('slug', formData.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')) }}
                placeholder="top-10-african-destinations" style={inputStyle} />
            </div>

            {/* AUTHOR NAME */}
            <div>
              <label style={labelStyle}>Author Name *</label>
              <input type="text" required value={formData.authorName} onChange={e => set('authorName', e.target.value)} placeholder="John Doe" style={inputStyle} />
            </div>

            {/* AUTHOR EMAIL */}
            <div>
              <label style={labelStyle}>Author Email</label>
              <input type="email" value={formData.authorEmail} onChange={e => set('authorEmail', e.target.value)} placeholder="author@example.com" style={inputStyle} />
            </div>

            {/* CATEGORY */}
            <div>
              <label style={labelStyle}>Category</label>
              <select value={formData.category} onChange={e => set('category', e.target.value)} style={inputStyle}>
                <option value="destination_guides">Destination Guides</option>
                <option value="travel_tips">Travel Tips</option>
                <option value="cultural_insights">Cultural Insights</option>
                <option value="promotions">Promotions</option>
                <option value="investor_news">Investor/News Updates</option>
              </select>
            </div>

            {/* TAGS */}
            <div>
              <label style={labelStyle}>Tags</label>
              <input type="text" value={formData.tags} onChange={e => set('tags', e.target.value)} placeholder="e.g., Rwanda, Adventure, Gorillas (comma-separated)" style={inputStyle} />
            </div>

            {/* PUBLISH DATE */}
            <div>
              <label style={labelStyle}>Publish Date</label>
              <input type="date" value={formData.publishDate} onChange={e => set('publishDate', e.target.value)} style={inputStyle} />
            </div>

            {/* STATUS */}
            <div>
              <label style={labelStyle}>Status</label>
              <select value={formData.status} onChange={e => set('status', e.target.value)} style={inputStyle}>
                <option value="draft">Draft</option>
                <option value="pending">Pending Review</option>
                <option value="published">Published</option>
              </select>
            </div>

            {/* FEATURED */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={e => set('featured', e.target.checked)}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <label style={{ ...labelStyle, marginBottom: 0, cursor: 'pointer' }}>Mark as Featured</label>
            </div>

            {/* EXCERPT */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Excerpt (Short Summary)</label>
              <textarea value={formData.excerpt} onChange={e => set('excerpt', e.target.value)} placeholder="Brief summary of the blog post..." rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* CONTENT */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Content *</label>
              <textarea required value={formData.content} onChange={e => set('content', e.target.value)} placeholder="Write your blog content here..." rows={8} style={{ ...inputStyle, resize: 'vertical' }} />
            </div>

            {/* SEO & CTA SECTION */}
            <div style={{ gridColumn: '1 / -1', background: '#f0f9ff', padding: '16px', borderRadius: '8px', border: '1px solid #bae6fd' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', marginBottom: '12px' }}>SEO & Call-to-Action</h3>
            </div>

            {/* META TITLE */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>SEO Meta Title</label>
              <input type="text" value={formData.metaTitle} onChange={e => set('metaTitle', e.target.value)} placeholder="e.g., Top 10 African Destinations | Forever Young Tours" style={inputStyle} />
              <p style={{ color: '#587089', fontSize: '0.8rem', fontFamily: FONT, marginTop: '4px' }}>Keep under 60 characters</p>
            </div>

            {/* META DESCRIPTION */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>SEO Meta Description</label>
              <textarea value={formData.metaDescription} onChange={e => set('metaDescription', e.target.value)} placeholder="Brief description for search engines..." rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
              <p style={{ color: '#587089', fontSize: '0.8rem', fontFamily: FONT, marginTop: '4px' }}>Keep under 160 characters</p>
            </div>

            {/* KEYWORDS */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>SEO Keywords</label>
              <input type="text" value={formData.keywords} onChange={e => set('keywords', e.target.value)} placeholder="e.g., Africa travel, safari, destinations, tour guide" style={inputStyle} />
              <p style={{ color: '#587089', fontSize: '0.8rem', fontFamily: FONT, marginTop: '4px' }}>Comma-separated keywords</p>
            </div>

            {/* CTA TYPE */}
            <div>
              <label style={labelStyle}>CTA Type</label>
              <select value={formData.ctaType} onChange={e => set('ctaType', e.target.value)} style={inputStyle}>
                <option value="tour">Tour Link</option>
                <option value="offer">Special Offer</option>
                <option value="registration">Registration</option>
                <option value="newsletter">Newsletter Signup</option>
              </select>
            </div>

            {/* CTA VALUE */}
            <div>
              <label style={labelStyle}>CTA Value (Tour ID or URL)</label>
              <input type="text" value={formData.ctaValue} onChange={e => set('ctaValue', e.target.value)} placeholder="e.g., tour-123 or /offers/early-bird" style={inputStyle} />
            </div>

            {/* CTA TEXT */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>CTA Button Text</label>
              <input type="text" value={formData.ctaText} onChange={e => set('ctaText', e.target.value)} placeholder="e.g., Explore Related Tour" style={inputStyle} />
            </div>

            {/* FEATURED IMAGE */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={labelStyle}>Featured Image</label>
              <div
                onClick={() => fileInputRef.current?.click()}
                style={{ border: '2px dashed #bae6fd', borderRadius: '10px', padding: '20px', textAlign: 'center', cursor: 'pointer', background: '#f0f9ff', transition: 'border-color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#0ea5e9'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#bae6fd'}
              >
                {imagePreview ? (
                  <div>
                    <img src={imagePreview} alt="Preview" style={{ maxHeight: '180px', maxWidth: '100%', borderRadius: '8px', marginBottom: '10px', objectFit: 'cover' }} />
                    <p style={{ color: '#0369a1', fontSize: '0.85rem', fontFamily: FONT, fontWeight: 600 }}>Click to change image</p>
                  </div>
                ) : (
                  <div>
                    <Upload style={{ width: '40px', height: '40px', color: '#0ea5e9', margin: '0 auto 8px' }} />
                    <p style={{ color: '#587089', fontSize: '0.9rem', fontFamily: FONT, marginBottom: '4px' }}>Click to upload featured image</p>
                    <p style={{ color: '#94a3b8', fontSize: '0.8rem', fontFamily: FONT }}>PNG, JPG, WEBP up to 5MB</p>
                  </div>
                )}
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageFile} style={{ display: 'none' }} />
              </div>
            </div>

            {/* BUTTONS */}
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button type="button" onClick={resetForm} style={{ padding: '10px 20px', background: '#e0f2fe', color: '#0369a1', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', fontFamily: FONT }}>
                Cancel
              </button>
              <button type="submit" disabled={loading} style={{ padding: '10px 24px', background: loading ? '#bfdbfe' : 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: 'white', border: 'none', borderRadius: '6px', cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 700, fontSize: '0.9rem', fontFamily: FONT }}>
                {loading ? 'Saving...' : editingId ? 'Update Post' : 'Create Post'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* FILTER BUTTONS */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {['all', 'draft', 'pending', 'published'].map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            style={{
              padding: '10px 16px',
              background: filter === status ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : '#e0f2fe',
              color: filter === status ? 'white' : '#0369a1',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.9rem',
              fontFamily: FONT,
              transition: 'all 0.3s ease'
            }}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)} ({blogs.filter(b => status === 'all' || b.status === status).length})
          </button>
        ))}
      </div>

      {/* BLOGS TABLE */}
      <div style={{ background: 'white', padding: '24px', borderRadius: '12px', border: '2px solid rgba(14,165,233,0.15)', boxShadow: '0 4px 15px rgba(14,165,233,0.08)' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0c1f32', marginBottom: '16px', fontFamily: FONT }}>
          All Blog Posts ({blogs.length})
        </h2>
        {!allBlogs || allBlogs.length === 0 ? (
          <LoadingSpinner size="md" text="Loading blog posts..." />
        ) : blogs.length > 0 ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: FONT }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(14,165,233,0.15)' }}>
                  {['Image', 'Title', 'Author', 'Status', 'Featured', 'Views', 'Publish Date', 'Actions'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '12px', color: '#587089', fontWeight: 600, fontSize: '0.875rem' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {blogs.map(blog => (
                  <tr key={blog._id} style={{ borderBottom: '1px solid rgba(14,165,233,0.08)' }}>
                    <td style={{ padding: '10px 12px' }}>
                      {blog.featuredImage ? (
                        <img
                          src={blog.featuredImage.startsWith('data:') || blog.featuredImage.startsWith('http') ? blog.featuredImage : `data:image/jpeg;base64,${blog.featuredImage}`}
                          alt={blog.title}
                          style={{ width: '56px', height: '40px', objectFit: 'cover', borderRadius: '6px' }}
                          onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement.innerHTML = '<div style="width: 56px; height: 40px; background: #e0f2fe; border-radius: 6px; display: flex; align-items: center; justify-content: center;"><span style="font-size: 0.65rem; color: #94a3b8;">No img</span></div>' }}
                        />
                      ) : (
                        <div style={{ width: '56px', height: '40px', background: '#e0f2fe', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <span style={{ fontSize: '0.65rem', color: '#94a3b8' }}>No img</span>
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '12px', color: '#0c1f32', fontSize: '0.9rem', fontWeight: 600 }}>{blog.title}</td>
                    <td style={{ padding: '12px', color: '#587089', fontSize: '0.85rem' }}>{blog.authorName}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ display: 'inline-block', padding: '3px 10px', borderRadius: '6px', fontSize: '0.78rem', fontWeight: 600, background: blog.status === 'published' ? '#d1fae5' : blog.status === 'draft' ? '#fef3c7' : '#e0e7ff', color: blog.status === 'published' ? '#065f46' : blog.status === 'draft' ? '#92400e' : '#3730a3' }}>
                        {blog.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <input
                        type="checkbox"
                        checked={blog.featured || false}
                        onChange={(e) => {
                          updateBlog({ id: blog._id, featured: e.target.checked })
                          toast.success(e.target.checked ? 'Blog marked as featured!' : 'Blog removed from featured', { position: 'top-right' })
                        }}
                        style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                      />
                    </td>
                    <td style={{ padding: '12px', color: '#0369a1', fontSize: '0.9rem', fontWeight: 600 }}>{blog.views || 0}</td>
                    <td style={{ padding: '12px', color: '#587089', fontSize: '0.85rem' }}>
                      {blog.publishedAt ? new Date(blog.publishedAt).toLocaleDateString() : '—'}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <button onClick={() => handleEdit(blog)} style={{ padding: '6px 10px', background: '#e0f2fe', color: '#0369a1', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '6px' }}>
                        <Edit2 style={{ width: '14px', height: '14px', display: 'inline-block' }} />
                      </button>
                      <button onClick={() => handleDelete(blog._id, blog.title)} style={{ padding: '6px 10px', background: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        <Trash2 style={{ width: '14px', height: '14px', display: 'inline-block' }} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ color: '#587089', textAlign: 'center', padding: '32px', fontFamily: FONT }}>No blogs found. Click "Create Blog Post" to add one.</p>
        )}
      </div>

      {/* BLOG DETAIL MODAL */}
      {selectedBlogForDetails && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '32px',
            maxWidth: '700px',
            width: '90%',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
          }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: 900,
              color: '#0c1f32',
              marginBottom: '20px',
              fontFamily: FONT
            }}>
              {selectedBlogForDetails.title}
            </h2>
            {selectedBlogForDetails.featuredImage && (
              <img
                src={selectedBlogForDetails.featuredImage.startsWith('data:') || selectedBlogForDetails.featuredImage.startsWith('http') ? selectedBlogForDetails.featuredImage : `data:image/jpeg;base64,${selectedBlogForDetails.featuredImage}`}
                alt={selectedBlogForDetails.title}
                style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '8px', marginBottom: '20px' }}
              />
            )}
            <div style={{ marginBottom: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <p style={{ fontSize: '0.875rem', color: '#587089', marginBottom: '4px' }}>Author</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#0c1f32' }}>{selectedBlogForDetails.authorName}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.875rem', color: '#587089', marginBottom: '4px' }}>Views</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#0369a1' }}>{selectedBlogForDetails.views || 0}</p>
              </div>
            </div>
            {selectedBlogForDetails.excerpt && (
              <div style={{ marginBottom: '16px', padding: '12px', background: '#f0f9ff', borderRadius: '6px', borderLeft: '4px solid #0ea5e9' }}>
                <p style={{ fontSize: '0.875rem', color: '#587089', marginBottom: '4px', fontWeight: 600 }}>Summary</p>
                <p style={{ fontSize: '0.9rem', color: '#0c1f32' }}>{selectedBlogForDetails.excerpt}</p>
              </div>
            )}
            <div style={{ marginBottom: '16px', padding: '12px', background: '#f0f9ff', borderRadius: '6px' }}>
              <p style={{ fontSize: '0.9rem', color: '#0c1f32', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                {selectedBlogForDetails.content}
              </p>
            </div>
            <button
              onClick={() => setSelectedBlogForDetails(null)}
              style={{
                width: '100%',
                padding: '10px 16px',
                background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.9rem',
                fontFamily: FONT
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
})

BlogManagement.displayName = 'BlogManagement'

export default BlogManagement
