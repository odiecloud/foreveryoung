import React, { useState } from 'react'
import { useRecentBlogPosts, useBlogPostsByCategory } from '../hooks/useConvex'

const Blog = () => {
  const recentPosts = useRecentBlogPosts() ?? []
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  // Get posts based on selected category
  const categoryPosts = selectedCategory ? useBlogPostsByCategory(selectedCategory) ?? [] : []
  const posts = selectedCategory ? categoryPosts : recentPosts

  // Filter posts by search term
  const filteredPosts = posts.filter(post => 
    (post.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (post.excerpt || '').toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSearch = (e) => {
    e.preventDefault()
    // Search filter is already applied via filteredPosts above
    setCurrentPage(1)
  }

  const handleCategoryFilter = (categoryId) => {
    setSelectedCategory(categoryId)
    setCurrentPage(1)
  }

  const formatDate = (dateString) => {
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
        minHeight: '600px',
        background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center'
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
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No blog posts found. Check back soon!</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {filteredPosts.map((post) => (
                  <a
                    key={post.id}
                    href={`#/blog/${post.slug}`}
                    className="group rounded-xl overflow-hidden bg-white transition-all hover:shadow-xl"
                    style={{ border: '1px solid #e5e7eb' }}
                  >
                    {/* Post Image */}
                    <div className="relative h-48 overflow-hidden bg-gray-200">
                      {post.featured_image ? (
                        <img
                          src={post.featured_image}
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
                      {post.category && (
                        <div
                          className="inline-block text-xs font-bold px-3 py-1 rounded-full text-white mb-3"
                          style={{ background: post.category.color || '#3B82F6' }}
                        >
                          {post.category.name}
                        </div>
                      )}
                      <h3 className="text-lg font-bold text-slate-800 mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {post.excerpt || 'No description available'}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{post.author_name || 'Forever Young Tours'}</span>
                        <span>{formatDate(post.published_at || post.created_at)}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-200">
                        <span className="flex items-center gap-1 text-xs text-gray-600">
                          📖 {post.views || 0} views
                        </span>
                        <span className="flex items-center gap-1 text-xs text-gray-600">
                          ❤️ {post.likes || 0} likes
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg border-2 border-sky-300 text-sky-600 font-semibold disabled:opacity-50"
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
                            : 'border-2 border-sky-300 text-sky-600'
                        }`}
                        style={{
                          background: currentPage === i + 1 ? 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' : 'transparent'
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
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Blog
