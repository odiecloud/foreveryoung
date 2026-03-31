import React from 'react'
import { Star, MapPin, Clock, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'

const TourCard = ({ tour }) => {
  return (
    <div className="card overflow-hidden hover:shadow-2xl transition-all duration-300 group">
      {tour.imageUrl && (
        <div className="w-full h-56 bg-gray-300 rounded-2xl overflow-hidden mb-6 relative">
          <img
            src={tour.imageUrl}
            alt={tour.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
      )}

      <h3 className="text-xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
        {tour.name || tour.title}
      </h3>

      <p className="text-gray-600 text-sm mb-4 leading-relaxed font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
        {(tour.description || '').slice(0, 80)}...
      </p>

      {/* TOUR INFO GRID */}
      <div className="grid grid-cols-2 gap-3 mb-6 pb-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-sky-600" />
          <div>
            <p className="text-xs text-gray-500 font-semibold">Duration</p>
            <p className="font-black text-gray-900 text-sm">{tour.durationDays || 5} days</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-sky-600" />
          <div>
            <p className="text-xs text-gray-500 font-semibold">Location</p>
            <p className="font-black text-gray-900 text-sm">{tour.region || 'Africa'}</p>
          </div>
        </div>
      </div>

      {/* RATING */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="w-4 h-4 fill-yellow-500 text-yellow-500"
            />
          ))}
        </div>
        <span className="text-sm font-black text-gray-900">4.8</span>
        <span className="text-xs text-gray-500 font-medium">(148 reviews)</span>
      </div>

      {/* PRICE & CTA */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-gray-500 font-semibold mb-1">From</p>
          <p className="text-3xl font-black text-sky-600" style={{ fontFamily: 'Inter, sans-serif' }}>
            ${tour.price || 2499}
          </p>
          <p className="text-xs text-gray-500 font-medium">per person</p>
        </div>
        <Link
          to={`/tour/${tour.id}`}
          className="inline-flex items-center gap-2 py-3 px-4 rounded-full text-white font-black text-sm transition-all hover:shadow-lg hover:-translate-y-0.5"
          style={{
            background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
            boxShadow: '0 4px 15px rgba(14, 165, 233, 0.25)'
          }}
        >
          View
          <TrendingUp className="w-4 h-4" />
        </Link>
      </div>
    </div>
  )
}

export default TourCard
