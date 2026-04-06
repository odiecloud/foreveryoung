import React, { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTours } from '../hooks/useConvex'
import { useRequireSubscription } from '../hooks/useRequireSubscription'
import { AuthContext } from '../context/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'
import { MapPin, Clock, Users, Star, Calendar, DollarSign, Zap, AlertCircle, CheckCircle, Flame, Check, X } from 'lucide-react'

const TourDetail = () => {
  const { tourId } = useParams()
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)
  const tours = useTours() ?? []
  const { subscription } = useRequireSubscription()
  const [tour, setTour] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    if (!subscription) {
      navigate('/tours')
      return
    }
    
    const foundTour = tours.find(t => t._id === tourId)
    setTour(foundTour)
    setLoading(false)
  }, [tourId, tours, subscription, navigate])

  if (!subscription) {
    return null
  }

  if (loading) {
    return <LoadingSpinner size="lg" text="Loading tour details" />
  }

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">Tour not found</p>
          <button
            onClick={() => navigate('/tours')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Tours
          </button>
        </div>
      </div>
    )
  }

  const handleBookNow = () => {
    navigate(`/booking/${tour._id}`)
  }

  const difficultyColors = {
    easy: '#22c55e',
    moderate: '#f59e0b',
    challenging: '#ef4444',
    extreme: '#7c3aed'
  }

  return (
    <div>

      {/* HERO SECTION */}
      {tour.imageUrl && (
        <div className="w-full h-96 bg-gray-300 overflow-hidden mb-8">
          <img
            src={tour.imageUrl}
            alt={tour.name}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* MAIN CONTENT */}
      <div className="max-w-6xl mx-auto px-8 mb-16">
        {/* TITLE & LOCATION */}
        <div className="mb-8">
          <h1 className="text-5xl font-black text-gray-900 mb-4">{tour.name}</h1>
          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin size={20} className="text-blue-600" />
              <span className="font-semibold">{tour.destination}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Clock size={20} className="text-blue-600" />
              <span className="font-semibold">{tour.durationDays || 5} Days</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Users size={20} className="text-blue-600" />
              <span className="font-semibold">{tour.minParticipants || 2} - {tour.maxParticipants || 12} People</span>
            </div>
          </div>
        </div>

        {/* RATING */}
        <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-200">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-5 h-5 fill-yellow-500 text-yellow-500"
              />
            ))}
          </div>
          <span className="text-lg font-black text-gray-900">4.8</span>
          <span className="text-gray-600 font-medium">(148 reviews)</span>
        </div>

        {/* DESCRIPTION */}
        <div className="mb-12">
          <h2 className="text-2xl font-black text-gray-900 mb-4">About This Tour</h2>
          <p className="text-gray-700 leading-relaxed text-lg font-medium">
            {tour.description}
          </p>
        </div>

        {/* DETAILS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* LEFT COLUMN */}
          <div>
            <h3 className="text-xl font-black text-gray-900 mb-6">Tour Details</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-gray-600 font-semibold">Category</span>
                <span className="font-black text-gray-900 capitalize">
                  {tour.category?.replace(/_/g, ' ')}
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-gray-600 font-semibold">Duration</span>
                <span className="font-black text-gray-900">{tour.durationDays || 5} Days</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-gray-600 font-semibold">Group Size</span>
                <span className="font-black text-gray-900">
                  {tour.minParticipants || 2} - {tour.maxParticipants || 12} people
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-gray-600 font-semibold">Tour Type</span>
                <span className="font-black text-gray-900 capitalize">
                  {tour.tourType || 'Group'}
                </span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <span className="text-gray-600 font-semibold">Status</span>
                <span className={`font-black px-3 py-1 rounded-full text-sm ${
                  tour.status === 'active' ? 'bg-green-100 text-green-800' :
                  tour.status === 'inactive' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {tour.status}
                </span>
              </div>
              {tour.difficultyLevel && (
                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <span className="text-gray-600 font-semibold">Difficulty</span>
                  <span className="font-black px-3 py-1 rounded-full text-sm text-white" style={{ background: difficultyColors[tour.difficultyLevel] || '#6b7280' }}>
                    {tour.difficultyLevel.charAt(0).toUpperCase() + tour.difficultyLevel.slice(1)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN - PRICING */}
          <div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 sticky top-20">
              <h3 className="text-xl font-black text-gray-900 mb-8">Pricing</h3>
              
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2">Base Price</p>
                  <p className="text-3xl font-black text-blue-600">
                    ${tour.basePrice || 0}
                  </p>
                </div>

                <div className="border-t-2 border-blue-200 pt-6">
                  <p className="text-sm text-gray-600 font-semibold mb-2">Per Person</p>
                  <p className="text-4xl font-black text-blue-700">
                    ${tour.price || 0}
                  </p>
                </div>

                <div className="bg-blue-200/50 rounded-lg p-4">
                  <p className="text-sm text-gray-700 font-medium">
                    ✓ Includes all meals and accommodations
                  </p>
                  <p className="text-sm text-gray-700 font-medium mt-2">
                    ✓ Professional tour guide included
                  </p>
                  <p className="text-sm text-gray-700 font-medium mt-2">
                    ✓ Travel insurance covered
                  </p>
                </div>

                <button 
                  onClick={handleBookNow}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white font-black py-4 rounded-lg hover:shadow-lg hover:scale-105 transition-all"
                >
                  Book Now
                </button>

                <button 
                  onClick={() => navigate('/contact')}
                  className="w-full bg-white text-blue-600 font-black py-3 rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-all"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* INCLUSIONS & EXCLUSIONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {tour.inclusions && (
            <div>
              <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
                <Check className="w-6 h-6 text-green-600" />
                What's Included
              </h3>
              <ul className="space-y-3">
                {tour.inclusions.split('\n').filter(item => item.trim()).map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-medium">{item.trim()}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {tour.exclusions && (
            <div>
              <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
                <X className="w-6 h-6 text-red-600" />
                What's Not Included
              </h3>
              <ul className="space-y-3">
                {tour.exclusions.split('\n').filter(item => item.trim()).map((item, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-medium">{item.trim()}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* DETAILED ITINERARY - FROM DATABASE */}
        {tour.itinerary && (
          <div className="mb-12">
            <h3 className="text-2xl font-black text-gray-900 mb-8">Detailed Itinerary</h3>
            <div className="bg-white rounded-xl border-2 border-blue-100 p-8">
              <div className="prose prose-sm max-w-none" style={{ fontFamily: 'Inter, sans-serif' }}>
                {tour.itinerary.split('\n').map((line, i) => {
                  if (!line.trim()) return null
                  if (line.toLowerCase().startsWith('day')) {
                    return (
                      <h4 key={i} className="text-lg font-black text-blue-600 mt-6 mb-2 first:mt-0">
                        {line.trim()}
                      </h4>
                    )
                  }
                  return (
                    <p key={i} className="text-gray-700 font-medium leading-relaxed mb-2">
                      {line.trim()}
                    </p>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* TESTIMONIALS */}
        <div className="mb-12 bg-gray-50 rounded-2xl p-12">
          <h3 className="text-2xl font-black text-gray-900 mb-8">Guest Reviews</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Sarah Johnson',
                rating: 5,
                text: 'An absolutely incredible experience! The tour was well-organized and our guide was fantastic.'
              },
              {
                name: 'Michael Chen',
                rating: 5,
                text: 'Best vacation I\'ve ever had. The scenery, the people, the food - everything was amazing!'
              },
              {
                name: 'Emma Wilson',
                rating: 4,
                text: 'Wonderful tour with great experiences. Highly recommend to anyone looking for adventure.'
              }
            ].map((review, i) => (
              <div key={i} className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex gap-1 mb-3">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} size={16} className="fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-700 font-medium mb-4">{review.text}</p>
                <p className="font-black text-gray-900">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TourDetail
