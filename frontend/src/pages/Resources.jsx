import React from 'react'

const Resources = () => {
  return (
    <div className="section">
      <div className="container">
        <h1 className="text-4xl font-black mb-4">Travel Resources</h1>
        <p className="text-gray-600 text-lg mb-12">Practical guides, packing lists, cultural etiquette, and destination tips to help you travel with confidence.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: "Packing Guides", desc: "Expert packing lists for different destinations and seasons" },
            { title: "Visa Information", desc: "Entry requirements and visa guidance for popular destinations" },
            { title: "Cultural Etiquette", desc: "Local customs and respectful travel practices" },
            { title: "Destination Guides", desc: "Detailed guides to help you explore key destinations" }
          ].map((resource, i) => (
            <div key={i} className="card">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{resource.title}</h3>
              <p className="text-gray-600 mb-6">{resource.desc}</p>
              <a href="#" className="btn btn-primary">Learn More</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Resources
