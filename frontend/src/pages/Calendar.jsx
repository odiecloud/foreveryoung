import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, Clock, Tag, ArrowRight, List, LayoutGrid, Filter, ChevronLeft, ChevronRight } from 'lucide-react'
import { getTours } from '../utils/api'

// Helper function to map database category enum to display category
const mapCategory = (dbCategory) => {
  const categoryMap = {
    'motorcoach tours': 'Motorcoach',
    'rail tours': 'Rail',
    'cruises tours': 'Cruise',
    'city_break tours': 'City Break',
    'agro tours': 'Agro',
    'adventure tours': 'Adventure',
    'sports tours': 'Sports',
    'cultural tours': 'Cultural',
    'conference tours': 'Conference'
  }
  return categoryMap[dbCategory] || 'General'
}

// Helper to generate tour events with dates spanning their duration
const generateTourEvents = (tours) => {
  const events = []
  
  tours.forEach((tour, index) => {
    // Distribute tours across months 4-11 of 2026
    const months = [4, 5, 6, 7, 8, 9, 10, 11]
    const startMonth = months[index % months.length]
    const startDay = ((index % 27) + 1) // Day 1-27 to avoid month overflow
    const durationDays = tour.durationDays || 7
    
    // Create the start date
    const startDate = new Date(2026, startMonth - 1, startDay) // Month is 0-indexed
    const startDateStr = startDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    
    // Create event for each day of the tour
    for (let i = 0; i < durationDays; i++) {
      const eventDate = new Date(2026, startMonth - 1, startDay + i)
      const eventMonth = eventDate.getMonth() + 1
      const eventDay = eventDate.getDate()
      
      // Only add event if it's within 2026
      if (eventDate.getFullYear() === 2026) {
        events.push({
          id: `${tour.id}-${i}`,
          tourId: tour.id,
          name: tour.name,
          country: tour.country?.name || 'Various',
          region: tour.country?.name || 'Africa',
          category: mapCategory(tour.category),
          duration: `${tour.durationDays} days`,
          durationDays: tour.durationDays,
          month: eventMonth,
          year: 2026,
          day: eventDay,
          startDate: startDateStr,
          isFirstDay: i === 0,
          isLastDay: i === durationDays - 1,
          dayInTour: i + 1
        })
      }
    }
  })
  
  return events
}

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December']
const CATEGORIES = ['All', 'Cultural', 'Corporate', 'Trade Mission', 'Investment', 'Cruise', 'Adventure', 'Motorcoach', 'Rail', 'Sports', 'Agro', 'Conference', 'City Break']
const REGIONS = ['All', 'Africa', 'Caribbean', 'Europe', 'Asia', 'Middle East', 'Americas']

const categoryColor = {
  'Cultural': 'bg-sky-100 text-sky-700',
  'Corporate': 'bg-blue-100 text-blue-700',
  'Trade Mission': 'bg-cyan-100 text-cyan-700',
  'Investment': 'bg-indigo-100 text-indigo-700',
  'Cruise': 'bg-teal-100 text-teal-700',
  'Adventure': 'bg-emerald-100 text-emerald-700',
  'Motorcoach': 'bg-orange-100 text-orange-700',
  'Rail': 'bg-purple-100 text-purple-700',
  'Sports': 'bg-pink-100 text-pink-700',
  'Agro': 'bg-green-100 text-green-700',
  'Conference': 'bg-red-100 text-red-700',
  'City Break': 'bg-yellow-100 text-yellow-700',
}

// Calendar Grid Component
const CalendarGrid = ({ month, year, tours, categoryColor }) => {
  const firstDay = new Date(year, month - 1, 1).getDay()
  const daysInMonth = new Date(year, month, 0).getDate()
  const days = []

  // Add empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }

  // Add day cells
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day)
  }

  // Get tours for each day
  const getToursByDay = (day) => {
    return tours.filter(tour => tour.day === day && tour.month === month).slice(0, 3) // Limit to 3 tours per day
  }

  return (
    <div className="grid grid-cols-7 gap-0">
      {days.map((day, index) => {
        const dayTours = day ? getToursByDay(day) : []
        return (
          <div
            key={index}
            className="min-h-24 p-2 border"
            style={{
              borderColor: 'rgba(14,165,233,0.15)',
              background: day ? (index % 7 === 0 || index % 7 === 6 ? '#f0f9ff' : 'white') : '#f5f5f5'
            }}
          >
            {day && (
              <>
                <div className="text-sm font-bold text-gray-700 mb-1">{day}</div>
                <div className="space-y-0.5">
                  {dayTours.map(tour => (
                    <div
                      key={tour.id}
                      className={`text-xs font-bold px-1.5 py-0.5 rounded truncate text-white cursor-pointer hover:opacity-90 transition ${categoryColor[tour.category] || 'bg-gray-400'}`}
                      title={tour.name}
                    >
                      {tour.name.split(' ')[0]}
                    </div>
                  ))}
                  {dayTours.length === 0 && tours.length > 0 && (
                    <div className="text-xs text-gray-300">-</div>
                  )}
                </div>
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}

const CalendarPage = () => {
  const [view, setView] = useState('list') // 'list' | 'calendar'
  const [tours, setTours] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ country: '', category: 'All', month: 'All', region: 'All' })
  const [calendarMonth, setCalendarMonth] = useState(4) // April
  const [calendarYear, setCalendarYear] = useState(2026)

  // Fetch real tours from database
  useEffect(() => {
    const fetchTours = async () => {
      try {
        setLoading(true)
        const response = await getTours({ limit: 100 })
        const tourData = response.data.data || []
        const events = generateTourEvents(tourData)
        setTours(events)
      } catch (error) {
        console.error('Error fetching tours:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchTours()
  }, [])

  const filtered = tours.filter(t => {
    if (filters.category !== 'All' && t.category !== filters.category) return false
    if (filters.region !== 'All' && t.region !== filters.region) return false
    if (filters.month !== 'All' && t.month !== parseInt(filters.month)) return false
    if (filters.country && !t.country.toLowerCase().includes(filters.country.toLowerCase())) return false
    return true
  })

  const calendarFiltered = filtered.filter(t => t.month === calendarMonth && t.year === calendarYear)

  const prevMonth = () => {
    if (calendarMonth === 1) { setCalendarMonth(12); setCalendarYear(y => y - 1) }
    else setCalendarMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (calendarMonth === 12) { setCalendarMonth(1); setCalendarYear(y => y + 1) }
    else setCalendarMonth(m => m + 1)
  }

  return (
    <div>
      {/* HERO */}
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
          <img src="/images/towfiqu-barbhuiya-bwOAixLG0uc-unsplash.jpg" alt="" className="w-full h-full object-cover" style={{ opacity: 0.85 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.25) 0%, rgba(3,105,161,0.2) 60%, rgba(14,165,233,0.15) 100%)' }} />
        </div>
        <div className="max-w-6xl mx-auto w-full text-center relative z-10" style={{ paddingTop: 'calc(7rem + 20px)', paddingLeft: '20px', paddingRight: '20px' }}>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-5" style={{ background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)' }}>
            Global Schedule
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Upcoming Tours<br /><span style={{ color: '#7dd3fc' }}>& Events</span>
          </h1>
          <p className="text-xl text-white/80 mb-10 max-w-3xl mx-auto font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
            Display all upcoming tours and events globally. Browse by month, region, country, or category.
          </p>
          <Link
            to="/membership"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            style={{ background: 'white', color: '#0369a1', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}
          >
            Become a Member for Early Access
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* FILTERS + VIEW TOGGLE */}
      <section className="py-10 px-6 sticky top-0 z-50" style={{ background: 'white', borderBottom: '1px solid rgba(14,165,233,0.15)', boxShadow: '0 4px 20px rgba(14,165,233,0.08)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-4 items-end justify-between">
            <div className="flex flex-wrap gap-4 items-end flex-1">
              {/* Country */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-black text-gray-500 uppercase tracking-wide">Country</label>
                <input
                  type="text"
                  placeholder="e.g. Kenya"
                  value={filters.country}
                  onChange={e => setFilters(f => ({ ...f, country: e.target.value }))}
                  className="px-4 py-2 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-400"
                  style={{ border: '2px solid rgba(14,165,233,0.2)', minWidth: '130px' }}
                />
              </div>
              {/* Category */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-black text-gray-500 uppercase tracking-wide">Category</label>
                <select
                  value={filters.category}
                  onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}
                  className="px-4 py-2 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-400"
                  style={{ border: '2px solid rgba(14,165,233,0.2)' }}
                >
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              {/* Month */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-black text-gray-500 uppercase tracking-wide">Month</label>
                <select
                  value={filters.month}
                  onChange={e => setFilters(f => ({ ...f, month: e.target.value }))}
                  className="px-4 py-2 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-400"
                  style={{ border: '2px solid rgba(14,165,233,0.2)' }}
                >
                  <option value="All">All Months</option>
                  {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
                </select>
              </div>
              {/* Region */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-black text-gray-500 uppercase tracking-wide">Region</label>
                <select
                  value={filters.region}
                  onChange={e => setFilters(f => ({ ...f, region: e.target.value }))}
                  className="px-4 py-2 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-400"
                  style={{ border: '2px solid rgba(14,165,233,0.2)' }}
                >
                  {REGIONS.map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              {/* Clear */}
              {(filters.country || filters.category !== 'All' || filters.month !== 'All' || filters.region !== 'All') && (
                <button
                  onClick={() => setFilters({ country: '', category: 'All', month: 'All', region: 'All' })}
                  className="px-4 py-2 rounded-xl text-sm font-bold text-sky-600 hover:bg-sky-50 transition-all self-end"
                  style={{ border: '2px solid rgba(14,165,233,0.3)' }}
                >
                  Clear
                </button>
              )}
            </div>
            {/* View toggle */}
            <div className="flex gap-2 self-end">
              <button
                onClick={() => setView('list')}
                className="p-2.5 rounded-xl transition-all"
                style={{ background: view === 'list' ? 'linear-gradient(135deg,#0ea5e9,#0369a1)' : '#f0f9ff', color: view === 'list' ? 'white' : '#0369a1', border: '2px solid rgba(14,165,233,0.2)' }}
              >
                <List className="w-5 h-5" />
              </button>
              <button
                onClick={() => setView('calendar')}
                className="p-2.5 rounded-xl transition-all"
                style={{ background: view === 'calendar' ? 'linear-gradient(135deg,#0ea5e9,#0369a1)' : '#f0f9ff', color: view === 'calendar' ? 'white' : '#0369a1', border: '2px solid rgba(14,165,233,0.2)' }}
              >
                <Calendar className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-16 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)', minHeight: '60vh' }}>
        <div className="max-w-6xl mx-auto">

          {/* LIST VIEW */}
          {view === 'list' && (
            <>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {[...new Set(filtered.map(t => t.tourId))].length} Tour{[...new Set(filtered.map(t => t.tourId))].length !== 1 ? 's' : ''} Found
                </h2>
              </div>
              {filtered.length === 0 ? (
                <div className="text-center py-20 text-gray-500 font-semibold">
                  No tours match your filters. Try adjusting your search.
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {[...new Map(filtered.map(tour => [tour.tourId, tour])).values()].map(tour => (
                    <div
                      key={tour.tourId}
                      className="rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between group hover:-translate-y-0.5 transition-all"
                      style={{
                        background: 'white',
                        border: '2px solid rgba(14,165,233,0.12)',
                        boxShadow: '0 4px 20px rgba(14,165,233,0.07)'
                      }}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 flex-1">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className="text-lg font-black text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>{tour.name}</h3>
                            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${categoryColor[tour.category] || 'bg-gray-100 text-gray-600'}`}>
                              {tour.category}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm text-gray-600 font-medium">
                            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-sky-500" />{tour.country} · {tour.region}</span>
                            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-sky-500" />{tour.startDate}</span>
                            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-sky-500" />{tour.duration}</span>
                          </div>
                        </div>
                      </div>
                      <Link
                        to="/tours"
                        className="inline-flex items-center gap-2 py-2.5 px-5 rounded-full text-white font-bold text-sm transition-all hover:shadow-lg flex-shrink-0"
                        style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}
                      >
                        View Tour <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* CALENDAR VIEW */}
          {view === 'calendar' && (
            <div>
              {/* Month navigation */}
              <div className="flex items-center justify-between mb-8">
                <button onClick={prevMonth} className="p-2 rounded-xl hover:bg-sky-100 transition-all">
                  <ChevronLeft className="w-6 h-6 text-sky-600" />
                </button>
                <h2 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {MONTH_NAMES[calendarMonth - 1]} {calendarYear}
                </h2>
                <button onClick={nextMonth} className="p-2 rounded-xl hover:bg-sky-100 transition-all">
                  <ChevronRight className="w-6 h-6 text-sky-600" />
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="rounded-2xl overflow-hidden" style={{ background: 'white', border: '2px solid rgba(14,165,233,0.15)', boxShadow: '0 10px 40px rgba(14,165,233,0.08)' }}>
                {/* Days of week header */}
                <div className="grid grid-cols-7 gap-0 border-b-2" style={{ borderColor: 'rgba(14,165,233,0.15)' }}>
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="p-4 text-center font-bold text-sky-600 bg-sky-50">
                      {day}
                    </div>
                  ))}
                </div>

                {/* Calendar days */}
                <CalendarGrid 
                  month={calendarMonth} 
                  year={calendarYear} 
                  tours={calendarFiltered}
                  categoryColor={categoryColor}
                />
              </div>

              {/* Tours list for selected month */}
              {calendarFiltered.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Tours in {MONTH_NAMES[calendarMonth - 1]} {calendarYear}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...new Map(calendarFiltered.map(tour => [tour.tourId, tour])).values()].map(tour => (
                      <div
                        key={tour.tourId}
                        className="rounded-2xl overflow-hidden group hover:-translate-y-1 transition-all"
                        style={{
                          background: 'white',
                          border: '2px solid rgba(14,165,233,0.12)',
                          boxShadow: '0 4px 20px rgba(14,165,233,0.07)'
                        }}
                      >
                        <div className="p-1" style={{ background: 'linear-gradient(135deg, #0ea5e9, #0369a1)' }}>
                          <div className="text-center py-2">
                            <span className="text-white text-xs font-black uppercase tracking-widest">{tour.startDate}</span>
                          </div>
                        </div>
                        <div className="p-5">
                          <div className="flex items-start justify-between gap-2 mb-3">
                            <h3 className="text-base font-black text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>{tour.name}</h3>
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${categoryColor[tour.category] || 'bg-gray-100 text-gray-600'}`}>
                              {tour.category}
                            </span>
                          </div>
                          <div className="space-y-1.5 text-sm text-gray-600 font-medium mb-4">
                            <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-sky-500" />{tour.country} · {tour.region}</div>
                            <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-sky-500" />{tour.duration}</div>
                          </div>
                          <Link
                            to="/tours"
                            className="inline-flex items-center gap-2 py-2 px-4 rounded-full text-white font-bold text-sm transition-all hover:shadow-md"
                            style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}
                          >
                            View Tour <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 style={{ fontSize: 'clamp(2rem, 3vw, 3.15rem)', fontWeight: 900, color: '#ffffff', lineHeight: 1.04, letterSpacing: '-0.04em', fontFamily: 'Inter, sans-serif', marginBottom: '24px' }}>Don't Miss Out</h2>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255, 255, 255, 0.92)', marginBottom: '48px', fontFamily: 'Inter, sans-serif', fontWeight: 500, lineHeight: 1.6 }}>
            Become a member for early access to new departures and exclusive events.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center flex-wrap">
            <Link to="/membership" className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-sky-600 font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 bg-white" style={{ boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
              Become a Member
            </Link>
            <Link to="/tours" className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 border-white text-white">
              Browse Tours
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CalendarPage
