import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ArrowRight } from 'lucide-react'

const FeaturedDestination = ({ country }) => {
  return (
    <div className="card overflow-hidden hover:shadow-2xl transition-all duration-300 group h-full flex flex-col">
      {country.imageUrl ? (
        <div className="w-full h-48 bg-gray-300 rounded-xl overflow-hidden mb-6 relative">
          <img
            src={country.imageUrl}
            alt={country.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      ) : (
        <div className="w-full h-48 bg-gradient-to-br from-sky-400 to-blue-500 rounded-xl mb-6 flex items-center justify-center">
          <MapPin className="w-12 h-12 text-white opacity-50" />
        </div>
      )}

      <h3 className="text-2xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
        {country.name}
      </h3>

      {country.region && (
        <p className="text-sm font-bold text-sky-600 mb-3 uppercase tracking-wide">{country.region}</p>
      )}

      <p className="text-gray-600 text-sm mb-6 leading-relaxed font-medium flex-1">
        {country.tourismDescription?.slice(0, 100)}...
      </p>

      <Link
        to={`/tours?country=${country.countryCode || country.id}`}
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
  )
}

export default FeaturedDestination
