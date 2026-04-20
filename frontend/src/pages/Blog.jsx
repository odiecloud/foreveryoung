import React, { useState } from 'react'
import { useRecentBlogPosts, useBlogPostsByCategory, useBlogPostBySlug, useIncrementBlogViews } from '../hooks/useConvex'
import LoadingSpinner from '../components/LoadingSpinner'
import { X } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"

const Blog = () => {
  const recentPosts = useRecentBlogPosts() ?? []
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPost, setSelectedPost] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const incrementViews = useIncrementBlogViews()

  // Get posts based on selected category
  const categoryPosts = selectedCategory ? useBlogPostsByCategory(selectedCategory) ?? [] : []
  const posts = selectedCategory ? categoryPosts : recentPosts

  // Filter posts by search term
  const filteredPosts = posts.filter(post => 
    (post.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (post.excerpt || '').toLowerCase().includes(searchTerm.toLowerCase())
  )

  const postsPerPage = 9
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage)
  const startIdx = (currentPage - 1) * postsPerPage
  const displayedPosts = filteredPosts.slice(startIdx, startIdx + postsPerPage)

  const handleSearch = (e) => {
    e.preventDefault()
    setCurrentPage(1)
  }

  const handleCategoryFilter = (categoryId) => {
    setSelectedCategory(categoryId)
    setCurrentPage(1)
  }

  const handlePostClick = (post) => {
    setSelectedPost(post)
    if (post._id) {
      incrementViews({ id: post._id })
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div>
      {/* Hero Section - Full Page with Image */}
      <section style={{
        height: '100vh',
        minHeight: '700px',
        background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        marginTop: '-64px',
        paddingTop: '64px'
      }}>
        <div className="absolute inset-0">
          <img src="/images/lauren-mancke-aOC7TSLb1o8-unsplash.jpg" alt="" className="w-full h-full object-cover" style={{ opacity: 0.85 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.25) 0%, rgba(3,105,161,0.2) 60%, rgba(14,165,233,0.15) 100%)' }} />
        </div>
        <div className="max-w-4xl mx-auto w-full text-center relative z-10" style={{ paddingTop: 'clamp(5rem, 12vw, 9rem)', paddingLeft: '20px', paddingRight: '20px', paddingBottom: '3rem' }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-5" style={{ background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)', fontFamily: 'Inter, sans-serif' }}>
            Travel Insights & Stories
          </span>
          <h1 className="font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(1.8rem, 5vw, 3.5rem)', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
            Travel Stories &<br /><span style={{ color: '#7dd3fc' }}>Global Insights</span>
          </h1>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto font-medium" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.95rem, 2vw, 1.2rem)' }}>
            Discover travel tips, destination guides, and behind-the-scenes stories from Forever Young Tours. Explore the world through our curated blog.
          </p>
        </div>
      </section>

      {/* Search Section */}
      <div style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)', paddingTop: '40px', paddingBottom: '40px', paddingLeft: '24px', paddingRight: '24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <form onSubmit={handleSearch} className="mb-8">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search blog posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg border-2 border-sky-200 focus:outline-none focus:border-sky-400"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-lg text-white font-bold transition-all hover:shadow-lg"
                style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}
              >
                Search
              </button>
            </div>
          </form>

          {/* Category Filter */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Filter by Category</h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleCategoryFilter(null)}
                className={`px-4 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === null
                    ? 'text-white'
                    : 'text-slate-600 bg-white'
                }`}
                style={{
                  background: selectedCategory === null ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : '#f1f5f9'
                }}
              >
                All Categories
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Posts Section */}
      <div className="py-20 px-6" style={{ background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {!posts || posts.length === 0 ? (
            <LoadingSpinner size="md" text="Loading blog posts..." />
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No blog posts found. Check back soon!</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {displayedPosts.map((post) => (
                  <div
                    key={post._id}
                    onClick={() => handlePostClick(post)}
                    className="group rounded-xl overflow-hidden bg-white transition-all hover:shadow-xl cursor-pointer"
                    style={{ border: '1px solid #e5e7eb' }}
                  >
                    {/* Post Image */}
                    <div className="relative h-48 overflow-hidden bg-gray-200">
                      {post.featuredImage ? (
                        <img
                          src={
                            post.featuredImage.startsWith('data:') || post.featuredImage.startsWith('http') 
                              ? post.featuredImage 
                              : post.featuredImage.startsWith('/') && /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(post.featuredImage)
                              ? post.featuredImage
                              : `data:image/jpeg;base64,${post.featuredImage}`
                          }
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=300&fit=crop'
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-sky-200 to-sky-100">
                          <span className="text-sky-600 font-bold">No Image</span>
                        </div>
                      )}
                      {post.featured && (
                        <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          Featured
                        </div>
                      )}
                    </div>

                    {/* Post Content */}
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-2" style={{ fontFamily: FONT }}>
                        {post.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2" style={{ fontFamily: FONT }}>
                        {post.excerpt || 'No description available'}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-4" style={{ fontFamily: FONT }}>
                        <span>{post.authorName || 'Forever Young Tours'}</span>
                        <span>{formatDate(post.publishedAt || post.createdAt)}</span>
                      </div>
                      <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                        <span className="flex items-center gap-1 text-xs text-gray-600" style={{ fontFamily: FONT }}>
                          📖 {post.views || 0} views
                        </span>
                        <span className="flex items-center gap-1 text-xs text-gray-600" style={{ fontFamily: FONT }}>
                          ❤️ {post.likes || 0} likes
                        </span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handlePostClick(post)
                        }}
                        className="w-full mt-4 py-2 bg-sky-100 text-sky-600 font-bold rounded-lg hover:bg-sky-200 transition-all"
                        style={{ fontFamily: FONT }}
                      >
                        Read Full Article
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg border-2 border-sky-300 text-sky-600 font-semibold disabled:opacity-50"
                    style={{ fontFamily: FONT }}
                  >
                    Previous
                  </button>
                  <div className="flex gap-2">
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`px-3 py-2 rounded-lg font-semibold transition-all ${
                          currentPage === i + 1
                            ? 'text-white'
                            : 'text-sky-600 border-2 border-sky-300'
                        }`}
                        style={{
                          background: currentPage === i + 1 ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : 'transparent',
                          fontFamily: FONT
                        }}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 rounded-lg border-2 border-sky-300 text-sky-600 font-semibold disabled:opacity-50"
                    style={{ fontFamily: FONT }}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* BLOG DETAIL MODAL */}
      {selectedPost && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            maxWidth: '800px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            position: 'relative'
          }}>
            {/* Close Button */}
            <button
              onClick={() => setSelectedPost(null)}
              style={{
                position: 'sticky',
                top: 0,
                right: 0,
                zIndex: 10,
                marginLeft: 'auto',
                padding: '16px',
                background: 'white',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X className="w-6 h-6" style={{ color: '#0c1f32' }} />
            </button>

            {/* Featured Image */}
            {selectedPost.featuredImage && (
              <img 
                src={
                  selectedPost.featuredImage.startsWith('data:') || selectedPost.featuredImage.startsWith('http')
                    ? selectedPost.featuredImage
                    : selectedPost.featuredImage.startsWith('/') && /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(selectedPost.featuredImage)
                    ? selectedPost.featuredImage
                    : `data:image/jpeg;base64,${selectedPost.featuredImage}`
                }
                alt={selectedPost.title} 
                style={{ width: '100%', maxHeight: '400px', objectFit: 'cover' }} 
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
            )}

            {/* Content */}
            <div style={{ padding: '32px' }}>
              <h1 style={{
                fontSize: '2rem',
                fontWeight: 900,
                color: '#0c1f32',
                marginBottom: '16px',
                fontFamily: FONT,
                lineHeight: '1.2'
              }}>
                {selectedPost.title}
              </h1>

              {/* Metadata */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                alignItems: 'center',
                marginBottom: '24px',
                paddingBottom: '24px',
                borderBottom: '1px solid #e0f2fe',
                fontSize: '0.9rem',
                color: '#587089',
                fontFamily: FONT
              }}>
                <span>By {selectedPost.authorName || 'Forever Young Tours'}</span>
                <span>•</span>
                <span>{formatDate(selectedPost.publishedAt || selectedPost.createdAt)}</span>
                <span>•</span>
                <span>📖 {selectedPost.views || 0} views</span>
                <span>•</span>
                <span>❤️ {selectedPost.likes || 0} likes</span>
              </div>

              {/* Excerpt */}
              {selectedPost.excerpt && (
                <div style={{
                  padding: '16px',
                  background: '#f0f9ff',
                  borderLeft: '4px solid #0ea5e9',
                  borderRadius: '6px',
                  marginBottom: '24px',
                  fontSize: '1rem',
                  fontStyle: 'italic',
                  color: '#0c1f32',
                  fontFamily: FONT
                }}>
                  "{selectedPost.excerpt}"
                </div>
              )}

              {/* Main Content */}
              <div style={{
                fontSize: '1rem',
                lineHeight: '1.8',
                color: '#0c1f32',
                fontFamily: FONT,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
              }}>
                {selectedPost.content}
              </div>

              {/* Close Button at Bottom */}
              <button
                onClick={() => setSelectedPost(null)}
                style={{
                  width: '100%',
                  marginTop: '32px',
                  padding: '14px 24px',
                  background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '1rem',
                  fontFamily: FONT,
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(14, 165, 233, 0.2)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 6px 20px rgba(14, 165, 233, 0.3)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 15px rgba(14, 165, 233, 0.2)'}
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Blog
