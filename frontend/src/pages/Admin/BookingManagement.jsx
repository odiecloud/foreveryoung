import React, { useState, useMemo, memo } from 'react'
import { useBookings, useUpdateBooking } from '../../hooks/useConvex'
import { toast } from 'react-toastify'
import { CheckCircle, Clock, XCircle, Eye, Calendar, Users, DollarSign, TrendingUp, X, Search, Filter, MapPin } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"
const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}) : '—'
const fmtAmt  = (n) => n ? `$${Number(n).toLocaleString()}` : '—'

const STATUS_META = {
  pending:   { bg:'#fef3c7', color:'#d97706', dot:'#f59e0b', grad:'linear-gradient(135deg,#f59e0b,#d97706)',   icon: Clock        },
  confirmed: { bg:'#dcfce7', color:'#16a34a', dot:'#22c55e', grad:'linear-gradient(135deg,#22c55e,#16a34a)',   icon: CheckCircle  },
  completed: { bg:'#dbeafe', color:'#1d4ed8', dot:'#3b82f6', grad:'linear-gradient(135deg,#6366f1,#4338ca)',   icon: CheckCircle  },
  cancelled: { bg:'#fee2e2', color:'#dc2626', dot:'#ef4444', grad:'linear-gradient(135deg,#ef4444,#dc2626)',   icon: XCircle      },
}

const DetailRow = ({ label, value, mono }) => (
  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 0', borderBottom:'1px solid #f8fafc' }}>
    <span style={{ fontSize:'0.78rem', color:'#94a3b8', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.04em' }}>{label}</span>
    <span style={{ fontSize:'0.875rem', fontWeight:700, color:'#0f172a', fontFamily: mono?'monospace':FONT }}>{value || '—'}</span>
  </div>
)

const BookingManagement = memo(() => {
  const bookingsRaw   = useBookings() ?? []
  const bookings      = useMemo(() => bookingsRaw, [bookingsRaw])
  const updateBooking = useUpdateBooking()

  const [selectedBooking, setSelectedBooking] = useState(null)
  const [filter,  setFilter]  = useState('all')
  const [search,  setSearch]  = useState('')

  const filteredBookings = useMemo(() => {
    let list = filter === 'all' ? bookings : bookings.filter(b => b.status === filter)
    if (search) list = list.filter(b => `${b.customerName||''} ${b.tourName||''} ${b.bookingReference||''}`.toLowerCase().includes(search.toLowerCase()))
    return list
  }, [filter, search, bookings])

  const counts = useMemo(() => ({
    total:     bookings.length,
    pending:   bookings.filter(b=>b.status==='pending').length,
    confirmed: bookings.filter(b=>b.status==='confirmed').length,
    completed: bookings.filter(b=>b.status==='completed').length,
    cancelled: bookings.filter(b=>b.status==='cancelled').length,
    revenue:   bookings.filter(b=>b.status!=='cancelled').reduce((s,b)=>s+(b.totalPrice||b.totalAmount||0),0),
  }), [bookings])

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      await updateBooking({ id: bookingId, status: newStatus })
      setSelectedBooking(prev => prev ? {...prev, status: newStatus} : null)
      toast.success(`Status updated to ${newStatus}`)
    } catch (e) { toast.error('Update failed: ' + e.message) }
  }

  const filterTabs = [
    { value:'all',       label:'All',       count: counts.total },
    { value:'pending',   label:'Pending',   count: counts.pending   },
    { value:'confirmed', label:'Confirmed', count: counts.confirmed },
    { value:'completed', label:'Completed', count: counts.completed },
    { value:'cancelled', label:'Cancelled', count: counts.cancelled },
  ]

  const kpis = [
    { label:'Total Bookings', value: counts.total,           icon: Calendar,    grad:'linear-gradient(135deg,#0ea5e9,#0369a1)' },
    { label:'Pending',        value: counts.pending,         icon: Clock,       grad:'linear-gradient(135deg,#f59e0b,#d97706)' },
    { label:'Confirmed',      value: counts.confirmed,       icon: CheckCircle, grad:'linear-gradient(135deg,#22c55e,#16a34a)' },
    { label:'Revenue',        value: fmtAmt(counts.revenue), icon: DollarSign,  grad:'linear-gradient(135deg,#6366f1,#4338ca)' },
  ]

  return (
    <div style={{ fontFamily:FONT }}>

      {/* HERO */}
      <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#10b981 100%)', borderRadius:'20px', padding:'28px 32px', marginBottom:'24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-20px', right:'-20px', width:'160px', height:'160px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
        <div style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div>
            <div style={{ fontSize:'0.7rem', fontWeight:700, color:'rgba(255,255,255,0.45)', letterSpacing:'0.12em', marginBottom:'6px' }}>BOOKINGS</div>
            <h1 style={{ fontSize:'1.75rem', fontWeight:900, color:'white', letterSpacing:'-0.02em', marginBottom:'4px' }}>Booking Management</h1>
            <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.875rem' }}>{bookings.length} booking{bookings.length!==1?'s':''} total</p>
          </div>
          <div style={{ textAlign:'right' }}>
            <div style={{ fontSize:'1.8rem', fontWeight:900, color:'white', lineHeight:1 }}>{fmtAmt(counts.revenue)}</div>
            <div style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.45)', marginTop:'4px' }}>Total Revenue</div>
          </div>
        </div>
      </div>

      {/* KPI CARDS */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:'12px', marginBottom:'20px' }}>
        {kpis.map(k => {
          const Icon = k.icon
          return (
            <div key={k.label} style={{ background:'white', borderRadius:'14px', padding:'18px', border:'1px solid #e2e8f0', transition:'all 0.2s', cursor:'default' }}
              onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 8px 20px rgba(0,0,0,0.08)'}}
              onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='none'}}>
              <div style={{ width:'38px', height:'38px', borderRadius:'10px', background:k.grad, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'12px', boxShadow:'0 4px 8px rgba(0,0,0,0.15)' }}>
                <Icon size={17} style={{ color:'white' }} />
              </div>
              <div style={{ fontSize:'1.6rem', fontWeight:900, color:'#0f172a', lineHeight:1, marginBottom:'3px' }}>{k.value}</div>
              <div style={{ fontSize:'0.73rem', color:'#64748b', fontWeight:600 }}>{k.label}</div>
            </div>
          )
        })}
      </div>

      {/* FILTER TABS + SEARCH */}
      <div style={{ display:'flex', gap:'10px', marginBottom:'16px', flexWrap:'wrap', alignItems:'center' }}>
        <div style={{ display:'flex', gap:'4px', background:'white', padding:'4px', borderRadius:'12px', border:'1px solid #e2e8f0', flexWrap:'wrap' }}>
          {filterTabs.map(t => {
            const sm = STATUS_META[t.value]
            const isActive = filter === t.value
            return (
              <button key={t.value} onClick={()=>setFilter(t.value)}
                style={{ padding:'6px 14px', borderRadius:'8px', border:'none', cursor:'pointer', fontFamily:FONT, fontSize:'0.8rem', fontWeight:700, transition:'all 0.18s',
                  background: isActive ? (sm?.grad || 'linear-gradient(135deg,#0f172a,#1e3a5f)') : 'transparent',
                  color: isActive ? 'white' : '#64748b' }}>
                {t.label} <span style={{ fontWeight:800, opacity:0.8 }}>({t.count})</span>
              </button>
            )
          })}
        </div>
        <div style={{ position:'relative', flex:1, minWidth:'200px' }}>
          <Search size={14} style={{ position:'absolute', left:'12px', top:'50%', transform:'translateY(-50%)', color:'#94a3b8' }} />
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search bookings…"
            style={{ width:'100%', padding:'9px 12px 9px 34px', borderRadius:'10px', border:'1px solid #e2e8f0', fontFamily:FONT, fontSize:'0.85rem', outline:'none', boxSizing:'border-box' }} />
        </div>
        <span style={{ fontSize:'0.78rem', color:'#94a3b8' }}>{filteredBookings.length} result{filteredBookings.length!==1?'s':''}</span>
      </div>

      {/* TABLE */}
      <div style={{ background:'white', borderRadius:'16px', border:'1px solid #e2e8f0', overflow:'hidden', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ background:'#f8fafc' }}>
                {['Ref','Customer','Tour','Travel Date','Guests','Amount','Status',''].map(h => (
                  <th key={h} style={{ padding:'12px 14px', textAlign:'left', fontSize:'0.68rem', fontWeight:700, color:'#94a3b8', letterSpacing:'0.06em', textTransform:'uppercase', borderBottom:'1px solid #f1f5f9', whiteSpace:'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredBookings.length === 0 ? (
                <tr><td colSpan={8} style={{ padding:'60px', textAlign:'center' }}>
                  <Calendar size={40} style={{ color:'#e2e8f0', margin:'0 auto 12px' }} />
                  <p style={{ color:'#94a3b8', fontSize:'0.875rem' }}>No bookings found</p>
                </td></tr>
              ) : filteredBookings.map((b, i) => {
                const sm = STATUS_META[b.status] || STATUS_META.pending
                const StatusIcon = sm.icon
                const name = b.customerName || b.guestName || b.firstName || 'Guest'
                const initials = name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()
                return (
                  <tr key={b._id} style={{ borderBottom:'1px solid #f8fafc', background:i%2===0?'white':'#fafbfc', transition:'background 0.12s', cursor:'pointer' }}
                    onMouseEnter={e=>e.currentTarget.style.background='#f0fdf4'}
                    onMouseLeave={e=>e.currentTarget.style.background=i%2===0?'white':'#fafbfc'}
                    onClick={()=>setSelectedBooking(b)}>
                    <td style={{ padding:'12px 14px', fontFamily:'monospace', fontSize:'0.78rem', color:'#0ea5e9', fontWeight:700 }}>
                      {(b.bookingReference||b._id)?.slice(-8)}
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <div style={{ display:'flex', alignItems:'center', gap:'9px' }}>
                        <div style={{ width:'32px', height:'32px', borderRadius:'8px', background:sm.grad, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                          <span style={{ color:'white', fontSize:'0.68rem', fontWeight:800 }}>{initials}</span>
                        </div>
                        <div>
                          <div style={{ fontWeight:700, fontSize:'0.85rem', color:'#0f172a' }}>{name}</div>
                          {b.customerEmail && <div style={{ fontSize:'0.7rem', color:'#94a3b8' }}>{b.customerEmail}</div>}
                        </div>
                      </div>
                    </td>
                    <td style={{ padding:'12px 14px', fontSize:'0.82rem', color:'#475569', fontWeight:600, maxWidth:'160px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{b.tourName||'—'}</td>
                    <td style={{ padding:'12px 14px', fontSize:'0.78rem', color:'#64748b', whiteSpace:'nowrap' }}>{fmtDate(b.travelDate||b.bookingDate)}</td>
                    <td style={{ padding:'12px 14px', fontSize:'0.85rem', fontWeight:700, color:'#0f172a', textAlign:'center' }}>{b.participants||b.numberOfPeople||'—'}</td>
                    <td style={{ padding:'12px 14px', fontSize:'0.875rem', fontWeight:800, color:'#10b981' }}>{fmtAmt(b.totalPrice||b.totalAmount)}</td>
                    <td style={{ padding:'12px 14px' }}>
                      <div style={{ display:'flex', alignItems:'center', gap:'5px' }}>
                        <div style={{ width:'7px', height:'7px', borderRadius:'50%', background:sm.dot }} />
                        <span style={{ padding:'3px 9px', borderRadius:'20px', fontSize:'0.7rem', fontWeight:700, background:sm.bg, color:sm.color, whiteSpace:'nowrap' }}>{b.status}</span>
                      </div>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <button onClick={e=>{e.stopPropagation();setSelectedBooking(b)}} style={{ padding:'6px 10px', background:'#e0f2fe', color:'#0369a1', border:'none', borderRadius:'7px', cursor:'pointer', display:'flex', alignItems:'center', gap:'4px', fontSize:'0.75rem', fontWeight:600 }}>
                        <Eye size={12}/> View
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div style={{ padding:'12px 16px', borderTop:'1px solid #f1f5f9', fontSize:'0.78rem', color:'#94a3b8' }}>
          {filteredBookings.length} of {bookings.length} bookings
        </div>
      </div>

      {/* DETAIL MODAL */}
      {selectedBooking && (() => {
        const sb = selectedBooking
        const sm = STATUS_META[sb.status] || STATUS_META.pending
        return (
          <div style={{ position:'fixed', inset:0, background:'rgba(15,23,42,0.6)', backdropFilter:'blur(6px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000, padding:'20px' }}
            onClick={()=>setSelectedBooking(null)}>
            <div style={{ background:'white', borderRadius:'20px', width:'100%', maxWidth:'520px', maxHeight:'90vh', overflowY:'auto', boxShadow:'0 32px 80px rgba(0,0,0,0.3)' }}
              onClick={e=>e.stopPropagation()}>

              {/* MODAL HEADER */}
              <div style={{ background:sm.grad, borderRadius:'20px 20px 0 0', padding:'24px 28px', position:'relative' }}>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                  <div>
                    <div style={{ fontSize:'0.68rem', fontWeight:700, color:'rgba(255,255,255,0.6)', letterSpacing:'0.1em', marginBottom:'4px' }}>BOOKING DETAILS</div>
                    <h2 style={{ fontSize:'1.25rem', fontWeight:900, color:'white', marginBottom:'4px' }}>#{(sb.bookingReference||sb._id)?.slice(-8)}</h2>
                    <div style={{ display:'flex', alignItems:'center', gap:'6px', padding:'3px 10px', background:'rgba(255,255,255,0.2)', borderRadius:'20px', display:'inline-flex' }}>
                      <span style={{ fontSize:'0.72rem', fontWeight:700, color:'white' }}>{sb.status?.toUpperCase()}</span>
                    </div>
                  </div>
                  <button onClick={()=>setSelectedBooking(null)} style={{ width:'36px', height:'36px', borderRadius:'50%', background:'rgba(255,255,255,0.15)', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <X size={16} style={{ color:'white' }} />
                  </button>
                </div>
              </div>

              <div style={{ padding:'24px 28px' }}>
                {/* AMOUNT HIGHLIGHT */}
                <div style={{ background:'#f8fafc', borderRadius:'12px', padding:'16px 20px', marginBottom:'20px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ fontSize:'0.78rem', color:'#64748b', fontWeight:600 }}>Total Amount</span>
                  <span style={{ fontSize:'1.5rem', fontWeight:900, color:'#0f172a' }}>{fmtAmt(sb.totalAmount||sb.totalPrice)}</span>
                </div>

                <DetailRow label="Customer" value={sb.customerName||sb.guestName||'—'} />
                <DetailRow label="Email"    value={sb.customerEmail} />
                <DetailRow label="Phone"    value={sb.customerPhone||'Not provided'} />
                <DetailRow label="Tour"     value={sb.tourName} />
                <DetailRow label="Participants" value={sb.participants||sb.numberOfPeople} />
                <DetailRow label="Travel Date"  value={fmtDate(sb.travelDate)} />
                <DetailRow label="Booked On"    value={fmtDate(sb.createdAt||sb.bookingDate)} />
                {sb.specialRequests && (
                  <div style={{ margin:'16px 0', padding:'14px', background:'#f0f9ff', borderRadius:'10px', borderLeft:'4px solid #0ea5e9' }}>
                    <div style={{ fontSize:'0.72rem', color:'#0369a1', fontWeight:700, marginBottom:'6px' }}>SPECIAL REQUESTS</div>
                    <p style={{ fontSize:'0.875rem', color:'#374151', lineHeight:1.5 }}>{sb.specialRequests}</p>
                  </div>
                )}

                {/* STATUS CHANGE */}
                <div style={{ marginTop:'20px', paddingTop:'20px', borderTop:'1px solid #f1f5f9' }}>
                  <p style={{ fontSize:'0.75rem', fontWeight:700, color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'10px' }}>Change Status</p>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px' }}>
                    {Object.entries(STATUS_META).map(([key, meta]) => (
                      <button key={key} onClick={()=>handleStatusChange(sb._id, key)}
                        style={{ padding:'10px', borderRadius:'10px', border:`2px solid ${sb.status===key?'transparent':'#e2e8f0'}`, cursor:'pointer', fontFamily:FONT, fontSize:'0.82rem', fontWeight:700, transition:'all 0.18s',
                          background: sb.status===key ? meta.grad : 'white',
                          color: sb.status===key ? 'white' : meta.color }}>
                        {key.charAt(0).toUpperCase()+key.slice(1)}
                        {sb.status===key && <span style={{ marginLeft:'4px', fontSize:'0.65rem' }}>✓ Current</span>}
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={()=>setSelectedBooking(null)}
                  style={{ width:'100%', marginTop:'20px', padding:'12px', background:'linear-gradient(135deg,#0f172a,#1e3a5f)', color:'white', border:'none', borderRadius:'10px', cursor:'pointer', fontFamily:FONT, fontSize:'0.9rem', fontWeight:700 }}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )
      })()}
    </div>
  )
})

BookingManagement.displayName = 'BookingManagement'
export default BookingManagement
