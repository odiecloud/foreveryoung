import React from 'react'

const Blog = () => {
  return (
    <div className="section">
      <div className="container">
        <h1 className="text-4xl font-black mb-4">Blog</h1>
        <p className="text-gray-600 text-lg">Travel stories, tips, and insights from Forever Young Tours are coming soon. Stay tuned for inspiring content about destinations, cultural experiences, and travel wisdom.</p>
        <div className="mt-12">
          <div className="card bg-gray-50 text-center py-12">
            <p className="text-gray-600 text-lg mb-6">More blog posts coming soon...</p>
            <a href="/contact" className="btn btn-primary">Subscribe for Updates</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Blog
