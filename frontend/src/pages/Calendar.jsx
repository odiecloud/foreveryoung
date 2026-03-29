import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, Clock, Tag, ArrowRight, List, LayoutGrid, Filter, ChevronLeft, ChevronRight } from 'lucide-react'

// Backend-ready: replace this with API call e.g. getTourSchedules()
const MOCK_TOURS = [
  { id: 1, name: 'Rwanda Signature Circuit', country: 'Rwanda', region: 'Africa', category: 'Cultural', duration: '8 days', month: 4, year: 2026, startDate: 'Apr 15, 2026' },
  { id: 2, name: 'African Trade Forum', country: 'Kenya', region: 'Africa', category: 'Trade Mission', duration: '3 days', month: 5, year: 2026, startDate: 'May 10, 2026' },
  { id: 3, name: 'Caribbean Cruise Experience', country: 'Caribbean', region: 'Caribbean', category: 'Cruise', duration: '7 days', month: 5, year: 2026, startDate: 'May 20, 2026' },
  { id: 4, name: 'Trade Mission to West Africa', country: 'Ghana', region: 'Africa', category: 'Trade Mission', duration: '10 days', month: 6, year: 2026, startDate: 'Jun 5, 2026' },
  { id: 5, name: 'European Cultural Journey', country: 'Italy', region: 'Europe', category: 'Cultural', duration: '10 days', month: 6, year: 2026, startDate: 'Jun 18, 2026' },
  { id: 6, name: 'Dubai Business Expo', country: 'UAE', region: 'Middle East', category: 'Corporate', duration: '3 days', month: 7, year: 2026, startDate: 'Jul 8, 2026' },
  { id: 7, name: 'Morocco Cultural Journey', country: 'Morocco', region: 'Africa', category: 'Cultural', duration: '9 days', month: 8, year: 2026, startDate: 'Aug 3, 2026' },
  { id: 8, name: 'Asia Investment Tour', country: 'Singapore', region: 'Asia', category: 'Investment', duration: '6 days', month: 9, year: 2026, startDate: 'Sep 12, 2026' },
]

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December']
const CATEGORIES = ['All', 'Cultural', 'Corporate', 'Trade Mission', 'Investment', 'Cruise', 'Adventure']
const REGIONS = ['All', 'Africa', 'Caribbean', 'Europe', 'Asia', 'Middle East', 'Americas']

const categoryColor = {
  'Cultural': 'bg-sky-100 text-sky-700',
  'Corporate': 'bg-blue-100 text-blue-700',
  'Trade Mission': 'bg-cyan-100 text-cyan-700',
  'Investment': 'bg-indigo-100 text-indigo-700',
  'Cruise': 'bg-teal-100 text-teal-700',
  'Adventure': 'bg-emerald-100 text-emerald-700',
}

const CalendarPage = () => {
  const [view, setView] = useState('list') // 'list' | 'calendar'
  const [tours, setTours] = useState(MOCK_TOURS)
  const [filters, setFilters] = useState({ country: '', category: 'All', month: 'All', region: 'All' })
  const [calendarMonth, setCalendarMonth] = useState(4) // 0-indexed: April = 3, but we store 1-indexed month
  const [calendarYear, setCalendarYear] = useState(2026)

  // Backend integration point: replace MOCK_TOURS with API response
  useEffect(() => {
    // Example: getTourSchedules().then(res => setTours(res.data))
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
          <img src="/images/towfiqu-barbhuiya-bwOAixLG0uc-unsplash.jpg" alt="" className="w-full h-full object-cover" style={{ opacity: 0.6 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(12,74,110,0.45) 0%, rgba(3,105,161,0.38) 60%, rgba(14,165,233,0.3) 100%)' }} />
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
                  {filtered.length} Tour{filtered.length !== 1 ? 's' : ''} Found
                </h2>
              </div>
              {filtered.length === 0 ? (
                <div className="text-center py-20 text-gray-500 font-semibold">
                  No tours match your filters. Try adjusting your search.
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {filtered.map(tour => (
                    <div
                      key={tour.id}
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

              {calendarFiltered.length === 0 ? (
                <div className="text-center py-20 text-gray-500 font-semibold">
                  No tours scheduled for {MONTH_NAMES[calendarMonth - 1]} {calendarYear}.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {calendarFiltered.map(tour => (
                    <div
                      key={tour.id}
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
              )}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>Don't Miss Out</h2>
          <p className="text-xl text-white mb-12 opacity-90 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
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
