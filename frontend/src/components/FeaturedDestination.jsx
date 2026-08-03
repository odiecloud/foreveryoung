import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ArrowRight } from 'lucide-react'

const getSafeImageSrc = (url) => {
  if (!url || typeof url !== 'string') return null
  if (url.startsWith('data:') || url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/')) return url
  if (url.length > 100) {
    const clean = url.replace(/^data:[^,]+,/, '')
    return `data:image/jpeg;base64,${clean}`
  }
  return null
}

const FeaturedDestination = ({ country }) => {
  const imgSrc = getSafeImageSrc(country.imageUrl)
  return (
    <div className="card overflow-hidden hover:shadow-2xl transition-all duration-300 group h-full flex flex-col rounded-2xl" style={{ border: '2px solid rgba(14, 165, 233, 0.15)', background: 'white', boxShadow: '0 4px 15px rgba(14, 165, 233, 0.08)' }}>
      {imgSrc ? (
        <div className="w-full h-80 bg-gray-300 overflow-hidden relative flex-shrink-0">
          <img
            src={imgSrc}
            alt={country.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => e.target.src = '/images/default-country.jpg'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      ) : (
        <div className="w-full h-80 bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center flex-shrink-0">
          <MapPin className="w-16 h-16 text-white opacity-50" />
        </div>
      )}

      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-2xl font-black text-gray-900 mb-3" style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '-0.01em' }}>
          {country.name}
        </h3>

        <p className="text-gray-600 text-sm mb-6 leading-relaxed font-medium flex-1">
          {(country.touristicDescription || country.tourismDescription || country.description || 'Explore this beautiful destination').slice(0, 120)}...
        </p>

        <Link
          to={`/tours/all?country=${country.countryCode || country.id}`}
          className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full text-white font-black text-sm transition-all hover:shadow-lg hover:-translate-y-0.5 w-full"
          style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 15px rgba(14, 165, 233, 0.25)'
          }}
        >
          Explore Tours
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  )
}

export default FeaturedDestination
