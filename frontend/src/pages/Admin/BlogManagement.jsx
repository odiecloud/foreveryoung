import React, { useState, useRef, useMemo, memo } from 'react'
import { useQuery } from 'convex/react'
import { api } from '../../../../convex/_generated/api'
import { useCreateBlogPost, useUpdateBlogPost } from '../../hooks/useConvex'
import { toast } from 'react-toastify'
import { Plus, Edit2, Trash2, Upload, X, BookOpen, Eye, Star, FileText, Search, LayoutGrid } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const inputStyle = {
  width: '100%', padding: '10px 14px', border: '1px solid #e2e8f0',
  borderRadius: '10px', fontSize: '0.875rem', fontFamily: FONT,
  boxSizing: 'border-box', outline: 'none', background: 'white', color: '#0f172a'
}
const labelStyle = {
  display: 'block', marginBottom: '6px', color: '#374151',
  fontWeight: 700, fontSize: '0.78rem', fontFamily: FONT,
  textTransform: 'uppercase', letterSpacing: '0.04em'
}

const BLOG_STATUS = {
  published: { bg:'#dcfce7', color:'#16a34a', dot:'#22c55e' },
  draft:     { bg:'#fef3c7', color:'#d97706', dot:'#f59e0b' },
  pending:   { bg:'#dbeafe', color:'#1d4ed8', dot:'#3b82f6' },
  rejected:  { bg:'#fee2e2', color:'#dc2626', dot:'#ef4444' },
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

  const bCounts = useMemo(() => ({
    all:       allBlogs.length,
    published: allBlogs.filter(b=>b.status==='published').length,
    draft:     allBlogs.filter(b=>b.status==='draft').length,
    pending:   allBlogs.filter(b=>b.status==='pending').length,
  }), [allBlogs])

  return (
    <div style={{ fontFamily: FONT }}>

      {/* HERO */}
      <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#8b5cf6 100%)', borderRadius:'20px', padding:'28px 32px', marginBottom:'24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'160px', height:'160px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
        <div style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'16px' }}>
          <div>
            <div style={{ fontSize:'0.7rem', fontWeight:700, color:'rgba(255,255,255,0.45)', letterSpacing:'0.12em', marginBottom:'6px' }}>CONTENT</div>
            <h1 style={{ fontSize:'1.75rem', fontWeight:900, color:'white', letterSpacing:'-0.02em', marginBottom:'4px' }}>Blog Management</h1>
            <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.875rem' }}>{allBlogs.length} post{allBlogs.length!==1?'s':''} · {bCounts.published} published</p>
          </div>
          <button onClick={()=>{ if (showForm) resetForm(); else setShowForm(true) }}
            style={{ padding:'11px 22px', background: showForm?'rgba(255,255,255,0.15)':'white', color: showForm?'white':'#0f172a', border:'none', borderRadius:'12px', cursor:'pointer', fontWeight:700, display:'flex', alignItems:'center', gap:'8px', fontSize:'0.875rem', fontFamily:FONT, flexShrink:0 }}>
            {showForm ? <><X size={15}/> Cancel</> : <><Plus size={15}/> New Post</>}
          </button>
        </div>
      </div>

      {/* STAT MINI CARDS */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))', gap:'12px', marginBottom:'20px' }}>
        {[
          { label:'Total Posts',  value: bCounts.all,       icon: BookOpen,  grad:'linear-gradient(135deg,#8b5cf6,#7c3aed)' },
          { label:'Published',    value: bCounts.published, icon: Eye,       grad:'linear-gradient(135deg,#22c55e,#16a34a)' },
          { label:'Drafts',       value: bCounts.draft,     icon: FileText,  grad:'linear-gradient(135deg,#f59e0b,#d97706)' },
          { label:'Pending',      value: bCounts.pending,   icon: Star,      grad:'linear-gradient(135deg,#0ea5e9,#0369a1)' },
        ].map(c=>{ const Icon=c.icon; return (
          <div key={c.label} style={{ background:'white', borderRadius:'14px', padding:'18px', border:'1px solid #e2e8f0', transition:'all 0.2s' }}
            onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 8px 20px rgba(0,0,0,0.08)'}}
            onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none'}}>
            <div style={{ width:'36px',height:'36px',borderRadius:'10px',background:c.grad,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'10px',boxShadow:'0 4px 8px rgba(0,0,0,0.15)'}}><Icon size={16} style={{color:'white'}}/></div>
            <div style={{ fontSize:'1.6rem', fontWeight:900, color:'#0f172a', lineHeight:1, marginBottom:'3px' }}>{c.value}</div>
            <div style={{ fontSize:'0.73rem', color:'#64748b', fontWeight:600 }}>{c.label}</div>
          </div>
        )})}
      </div>

      {/* FORM */}
      {showForm && (
        <div style={{ background:'white', borderRadius:'16px', border:'1px solid #e2e8f0', marginBottom:'24px', overflow:'hidden', boxShadow:'0 4px 20px rgba(0,0,0,0.07)' }}>
          <div style={{ background:'linear-gradient(135deg,#f8fafc,#f1f5f9)', padding:'20px 28px', borderBottom:'1px solid #e2e8f0', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <h2 style={{ fontSize:'1.1rem', fontWeight:800, color:'#0f172a' }}>
              {editingId ? '✏️ Edit Blog Post' : '✨ Create New Post'}
            </h2>
            <button onClick={resetForm} style={{ width:'32px',height:'32px',borderRadius:'8px',background:'#fee2e2',color:'#dc2626',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center' }}><X size={14}/></button>
          </div>
          <div style={{ padding:'28px' }}>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>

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
            <div style={{ gridColumn:'1/-1', display:'flex', gap:'10px', justifyContent:'flex-end', paddingTop:'8px' }}>
              <button type="button" onClick={resetForm} style={{ padding:'10px 20px', background:'#f1f5f9', color:'#64748b', border:'none', borderRadius:'10px', cursor:'pointer', fontWeight:700, fontSize:'0.875rem', fontFamily:FONT }}>Cancel</button>
              <button type="submit" disabled={loading} style={{ padding:'10px 24px', background: loading?'#94a3b8':'linear-gradient(135deg,#8b5cf6,#6d28d9)', color:'white', border:'none', borderRadius:'10px', cursor: loading?'not-allowed':'pointer', fontWeight:700, fontSize:'0.875rem', fontFamily:FONT, boxShadow:'0 4px 12px rgba(109,40,217,0.3)' }}>
                {loading ? 'Saving…' : editingId ? 'Update Post' : 'Publish Post'}
              </button>
            </div>
          </form>
          </div>
        </div>
      )}

      {/* FILTER + SEARCH */}
      <div style={{ display:'flex', gap:'10px', marginBottom:'16px', flexWrap:'wrap', alignItems:'center' }}>
        <div style={{ display:'flex', gap:'4px', background:'white', padding:'4px', borderRadius:'12px', border:'1px solid #e2e8f0' }}>
          {['all','published','draft','pending'].map(s => {
            const sm = BLOG_STATUS[s]
            const isActive = filter === s
            const cnt = bCounts[s] ?? allBlogs.filter(b=>b.status===s).length
            return (
              <button key={s} onClick={()=>setFilter(s)}
                style={{ padding:'6px 14px', borderRadius:'8px', border:'none', cursor:'pointer', fontFamily:FONT, fontSize:'0.8rem', fontWeight:700, transition:'all 0.18s',
                  background: isActive ? (sm ? `linear-gradient(135deg,${sm.dot},${sm.color})` : 'linear-gradient(135deg,#0f172a,#1e3a5f)') : 'transparent',
                  color: isActive ? 'white' : '#64748b' }}>
                {s.charAt(0).toUpperCase()+s.slice(1)} ({cnt})
              </button>
            )
          })}
        </div>
        <div style={{ flex:1 }} />
        <span style={{ fontSize:'0.78rem', color:'#94a3b8' }}>{blogs.length} post{blogs.length!==1?'s':''}</span>
      </div>

      {/* TABLE */}
      <div style={{ background:'white', borderRadius:'16px', border:'1px solid #e2e8f0', overflow:'hidden', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ background:'#f8fafc' }}>
                {['','Title','Author','Category','Status','Featured','Views','Published','Actions'].map(h=>(
                  <th key={h} style={{ padding:'12px 14px', textAlign:'left', fontSize:'0.68rem', fontWeight:700, color:'#94a3b8', letterSpacing:'0.06em', textTransform:'uppercase', borderBottom:'1px solid #f1f5f9', whiteSpace:'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {blogs.length === 0 ? (
                <tr><td colSpan={9} style={{ padding:'60px', textAlign:'center' }}>
                  <BookOpen size={40} style={{ color:'#e2e8f0', margin:'0 auto 12px' }} />
                  <p style={{ color:'#94a3b8', fontSize:'0.875rem' }}>No posts found. Create one above!</p>
                </td></tr>
              ) : blogs.map((blog, i) => {
                const sm = BLOG_STATUS[blog.status] || BLOG_STATUS.draft
                const imgSrc = blog.featuredImage ? (blog.featuredImage.startsWith('data:')||blog.featuredImage.startsWith('http') ? blog.featuredImage : `data:image/jpeg;base64,${blog.featuredImage}`) : null
                return (
                  <tr key={blog._id} style={{ borderBottom:'1px solid #f8fafc', background:i%2===0?'white':'#fafbfc', transition:'background 0.12s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='#faf5ff'}
                    onMouseLeave={e=>e.currentTarget.style.background=i%2===0?'white':'#fafbfc'}>
                    <td style={{ padding:'10px 14px' }}>
                      {imgSrc ? (
                        <img src={imgSrc} alt={blog.title} style={{ width:'56px', height:'40px', objectFit:'cover', borderRadius:'8px', border:'1px solid #e2e8f0' }} />
                      ) : (
                        <div style={{ width:'56px', height:'40px', background:'linear-gradient(135deg,#ede9fe,#ddd6fe)', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center' }}>
                          <BookOpen size={14} style={{ color:'#7c3aed' }} />
                        </div>
                      )}
                    </td>
                    <td style={{ padding:'12px 14px', maxWidth:'220px' }}>
                      <div style={{ fontWeight:700, fontSize:'0.875rem', color:'#0f172a', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{blog.title}</div>
                      {blog.excerpt && <div style={{ fontSize:'0.7rem', color:'#94a3b8', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', marginTop:'2px' }}>{blog.excerpt}</div>}
                    </td>
                    <td style={{ padding:'12px 14px', fontSize:'0.82rem', color:'#475569', whiteSpace:'nowrap' }}>{blog.authorName||'—'}</td>
                    <td style={{ padding:'12px 14px', fontSize:'0.75rem', color:'#64748b' }}>{(blog.category||'').replace(/_/g,' ')}</td>
                    <td style={{ padding:'12px 14px' }}>
                      <div style={{ display:'flex', alignItems:'center', gap:'5px' }}>
                        <div style={{ width:'7px', height:'7px', borderRadius:'50%', background:sm.dot }} />
                        <span style={{ padding:'3px 9px', borderRadius:'20px', fontSize:'0.7rem', fontWeight:700, background:sm.bg, color:sm.color }}>{blog.status}</span>
                      </div>
                    </td>
                    <td style={{ padding:'12px 14px', textAlign:'center' }}>
                      <button
                        onClick={()=>{ updateBlog({ id:blog._id, featured:!blog.featured }); toast.success(!blog.featured?'Marked featured':'Removed from featured') }}
                        style={{ width:'28px',height:'28px',borderRadius:'8px',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',background:blog.featured?'#fef3c7':'#f1f5f9' }}>
                        <Star size={13} style={{ color:blog.featured?'#d97706':'#cbd5e1', fill:blog.featured?'#d97706':'none' }} />
                      </button>
                    </td>
                    <td style={{ padding:'12px 14px', fontSize:'0.82rem', fontWeight:700, color:'#8b5cf6', textAlign:'center' }}>{blog.views||0}</td>
                    <td style={{ padding:'12px 14px', fontSize:'0.75rem', color:'#94a3b8', whiteSpace:'nowrap' }}>
                      {blog.publishedAt ? new Date(blog.publishedAt).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}) : '—'}
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <div style={{ display:'flex', gap:'5px' }}>
                        <button onClick={()=>handleEdit(blog)} style={{ padding:'6px 9px', background:'#ede9fe', color:'#7c3aed', border:'none', borderRadius:'7px', cursor:'pointer', display:'flex', alignItems:'center', gap:'3px', fontSize:'0.75rem', fontWeight:600 }}><Edit2 size={12}/> Edit</button>
                        <button onClick={()=>handleDelete(blog._id, blog.title)} style={{ padding:'6px 8px', background:'#fef2f2', color:'#dc2626', border:'none', borderRadius:'7px', cursor:'pointer' }}><Trash2 size={13}/></button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div style={{ padding:'12px 16px', borderTop:'1px solid #f1f5f9', fontSize:'0.78rem', color:'#94a3b8' }}>
          {blogs.length} of {allBlogs.length} posts
        </div>
      </div>

      {/* DETAIL MODAL */}
      {selectedBlogForDetails && (
        <div style={{ position:'fixed', inset:0, background:'rgba(15,23,42,0.6)', backdropFilter:'blur(6px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000, padding:'20px' }}
          onClick={()=>setSelectedBlogForDetails(null)}>
          <div style={{ background:'white', borderRadius:'20px', width:'100%', maxWidth:'680px', maxHeight:'90vh', overflowY:'auto', boxShadow:'0 32px 80px rgba(0,0,0,0.3)' }}
            onClick={e=>e.stopPropagation()}>
            {selectedBlogForDetails.featuredImage && (
              <img src={selectedBlogForDetails.featuredImage.startsWith('data:')||selectedBlogForDetails.featuredImage.startsWith('http')?selectedBlogForDetails.featuredImage:`data:image/jpeg;base64,${selectedBlogForDetails.featuredImage}`}
                alt={selectedBlogForDetails.title}
                style={{ width:'100%', height:'220px', objectFit:'cover', borderRadius:'20px 20px 0 0' }} />
            )}
            <div style={{ padding:'28px' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'16px' }}>
                <div style={{ flex:1 }}>
                  {selectedBlogForDetails.category && <span style={{ fontSize:'0.7rem', fontWeight:700, color:'#7c3aed', textTransform:'uppercase', letterSpacing:'0.08em' }}>{selectedBlogForDetails.category.replace(/_/g,' ')}</span>}
                  <h2 style={{ fontSize:'1.3rem', fontWeight:900, color:'#0f172a', marginTop:'4px' }}>{selectedBlogForDetails.title}</h2>
                </div>
                <button onClick={()=>setSelectedBlogForDetails(null)} style={{ width:'32px',height:'32px',borderRadius:'8px',background:'#f1f5f9',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginLeft:'12px' }}><X size={14}/></button>
              </div>
              <div style={{ display:'flex', gap:'16px', marginBottom:'16px' }}>
                <span style={{ fontSize:'0.82rem', color:'#64748b' }}>By <strong>{selectedBlogForDetails.authorName}</strong></span>
                <span style={{ fontSize:'0.82rem', color:'#94a3b8' }}>·</span>
                <span style={{ fontSize:'0.82rem', color:'#8b5cf6', fontWeight:700 }}>{selectedBlogForDetails.views||0} views</span>
              </div>
              {selectedBlogForDetails.excerpt && <p style={{ fontSize:'0.9rem', color:'#475569', lineHeight:1.7, marginBottom:'16px', padding:'12px 16px', background:'#faf5ff', borderRadius:'10px', borderLeft:'4px solid #8b5cf6' }}>{selectedBlogForDetails.excerpt}</p>}
              <div style={{ fontSize:'0.875rem', color:'#374151', lineHeight:1.8, whiteSpace:'pre-wrap', maxHeight:'300px', overflowY:'auto', padding:'16px', background:'#f8fafc', borderRadius:'10px', marginBottom:'20px' }}>{selectedBlogForDetails.content}</div>
              <button onClick={()=>setSelectedBlogForDetails(null)} style={{ width:'100%', padding:'12px', background:'linear-gradient(135deg,#8b5cf6,#7c3aed)', color:'white', border:'none', borderRadius:'10px', cursor:'pointer', fontFamily:FONT, fontSize:'0.9rem', fontWeight:700 }}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
})

BlogManagement.displayName = 'BlogManagement'

export default BlogManagement
