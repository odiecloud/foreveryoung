import React, { useMemo, memo } from 'react'
import { useTours, useUsers, useCountries, useRegions, useRecentBlogPosts } from '../../hooks/useConvex'
import {
  Map, Users, Calendar, DollarSign, Globe, BookOpen,
  Clock, CheckCircle, XCircle, AlertCircle, ArrowUpRight,
  Star, Plane, UserPlus, PlusCircle, BarChart2, Zap
} from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"
const fmt  = (n) => new Intl.NumberFormat('en-US', { style:'currency', currency:'USD', maximumFractionDigits:0 }).format(n||0)

const STATUS_STYLES = {
  confirmed:  { bg:'#dcfce7', color:'#15803d' },
  pending:    { bg:'#fef3c7', color:'#d97706' },
  cancelled:  { bg:'#fee2e2', color:'#dc2626' },
  completed:  { bg:'#dbeafe', color:'#1d4ed8' },
  paid:       { bg:'#dcfce7', color:'#15803d' },
  default:    { bg:'#f1f5f9', color:'#64748b' },
}

const getGreeting = () => {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

const KpiCard = ({ icon: Icon, label, value, color, bg, sub }) => (
  <div style={{ background:'white', borderRadius:'16px', padding:'22px 20px', border:'1px solid #e2e8f0', transition:'all 0.2s', cursor:'default' }}
    onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 16px 32px rgba(0,0,0,0.09)'; e.currentTarget.style.borderColor=color }}
    onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none'; e.currentTarget.style.borderColor='#e2e8f0' }}>
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'14px' }}>
      <div style={{ width:'42px', height:'42px', borderRadius:'12px', background:bg, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <Icon size={19} style={{ color }} />
      </div>
      {sub !== undefined && (
        <div style={{ display:'flex', alignItems:'center', gap:'3px', fontSize:'0.7rem', fontWeight:700, color:'#10b981', background:'#dcfce7', padding:'2px 7px', borderRadius:'20px' }}>
          <ArrowUpRight size={10}/>{sub}
        </div>
      )}
    </div>
    <div style={{ fontSize:'1.9rem', fontWeight:900, color:'#0f172a', lineHeight:1, marginBottom:'3px', fontFamily:FONT }}>{value}</div>
    <div style={{ fontSize:'0.78rem', color:'#64748b', fontWeight:600 }}>{label}</div>
  </div>
)

const QuickBtn = ({ icon: Icon, label, color, bg, onClick }) => (
  <button onClick={onClick}
    style={{ display:'flex', alignItems:'center', gap:'8px', padding:'10px 18px', borderRadius:'12px', border:'none', background:bg, color, cursor:'pointer', fontSize:'0.82rem', fontWeight:700, fontFamily:FONT, transition:'all 0.18s', flexShrink:0 }}
    onMouseEnter={e=>{ e.currentTarget.style.filter='brightness(0.94)'; e.currentTarget.style.transform='translateY(-1px)' }}
    onMouseLeave={e=>{ e.currentTarget.style.filter=''; e.currentTarget.style.transform='' }}>
    <Icon size={15}/>{label}
  </button>
)

const SystemStats = memo(({ bookings = [], user, onNavigate }) => {
  const allTours  = useTours()             ?? []
  const tours     = useTours('active')     ?? []
  const users     = useUsers()             ?? []
  const countries = useCountries('active') ?? []
  const regions   = useRegions('active')   ?? []
  const blogs     = useRecentBlogPosts(100)?? []

  const derived = useMemo(() => {
    const pending   = bookings.filter(b => b.status === 'pending').length
    const confirmed = bookings.filter(b => ['confirmed','paid'].includes(b.status)).length
    const cancelled = bookings.filter(b => b.status === 'cancelled').length
    const completed = bookings.filter(b => b.status === 'completed').length
    const revenue   = bookings.filter(b => b.status !== 'cancelled').reduce((s,b)=>s+(b.totalPrice||b.totalAmount||0),0)
    const recent    = [...bookings].sort((a,b)=>(b.createdAt||0)-(a.createdAt||0)).slice(0,8)

    const tourBookingCount = {}
    bookings.forEach(b => { if (b.tourId) tourBookingCount[b.tourId] = (tourBookingCount[b.tourId]||0)+1 })
    const topTours = allTours
      .map(t => ({ ...t, bCount: tourBookingCount[t._id]||t.bookingCount||0 }))
      .sort((a,b) => b.bCount - a.bCount)
      .slice(0,4)

    return { pending, confirmed, cancelled, completed, revenue, recent, topTours }
  }, [bookings, allTours])

  const kpiCards = [
    { icon:Map,        label:'Active Tours',     value:tours.length,               color:'#0ea5e9', bg:'#e0f2fe' },
    { icon:Users,      label:'Registered Users', value:users.length,               color:'#10b981', bg:'#dcfce7' },
    { icon:Calendar,   label:'Total Bookings',   value:bookings.length,            color:'#f59e0b', bg:'#fef3c7' },
    { icon:DollarSign, label:'Total Revenue',    value:fmt(derived.revenue),       color:'#6366f1', bg:'#ede9fe' },
    { icon:Globe,      label:'Destinations',     value:countries.length,           color:'#ec4899', bg:'#fce7f3' },
    { icon:BookOpen,   label:'Blog Posts',       value:blogs.length,               color:'#8b5cf6', bg:'#ede9fe' },
  ]

  const statusBreakdown = [
    { label:'Pending',   count:derived.pending,   color:'#d97706', bg:'#fef3c7', pct: bookings.length ? Math.round(derived.pending/bookings.length*100) : 0 },
    { label:'Confirmed', count:derived.confirmed, color:'#15803d', bg:'#dcfce7', pct: bookings.length ? Math.round(derived.confirmed/bookings.length*100) : 0 },
    { label:'Completed', count:derived.completed, color:'#1d4ed8', bg:'#dbeafe', pct: bookings.length ? Math.round(derived.completed/bookings.length*100) : 0 },
    { label:'Cancelled', count:derived.cancelled, color:'#dc2626', bg:'#fee2e2', pct: bookings.length ? Math.round(derived.cancelled/bookings.length*100) : 0 },
  ]

  return (
    <div style={{ fontFamily:FONT }}>

      {/* ── HERO BANNER ── */}
      <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e3a5f 45%,#0369a1 100%)', borderRadius:'20px', padding:'28px 32px', marginBottom:'24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-30px', right:'-30px', width:'220px', height:'220px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
        <div style={{ position:'absolute', bottom:'-50px', right:'100px', width:'160px', height:'160px', borderRadius:'50%', background:'rgba(56,189,248,0.08)' }} />
        <div style={{ position:'absolute', top:'50%', right:'32px', transform:'translateY(-50%)' }}>
          <Plane size={64} style={{ color:'rgba(255,255,255,0.06)', transform:'rotate(45deg)' }} />
        </div>
        <div style={{ position:'relative', zIndex:1 }}>
          <div style={{ fontSize:'0.7rem', fontWeight:700, color:'rgba(255,255,255,0.45)', letterSpacing:'0.12em', marginBottom:'6px' }}>FOREVER YOUNG TOURS — ADMIN</div>
          <h1 style={{ fontSize:'1.8rem', fontWeight:900, color:'white', marginBottom:'6px', letterSpacing:'-0.02em' }}>
            {getGreeting()}{user?.firstName ? `, ${user.firstName}` : ''} 👋
          </h1>
          <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.85rem', marginBottom:'20px' }}>
            {new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
            {derived.pending > 0 && <span style={{ marginLeft:'12px', background:'rgba(251,191,36,0.2)', border:'1px solid rgba(251,191,36,0.3)', color:'#fde68a', padding:'2px 10px', borderRadius:'20px', fontSize:'0.75rem', fontWeight:700 }}>⚡ {derived.pending} pending booking{derived.pending>1?'s':''}</span>}
          </p>
          {/* QUICK ACTIONS */}
          <div style={{ display:'flex', gap:'10px', flexWrap:'wrap' }}>
            {onNavigate && <>
              <QuickBtn icon={PlusCircle}  label="Add Tour"      color="#0369a1"  bg="rgba(14,165,233,0.15)"    onClick={()=>onNavigate('tours')} />
              <QuickBtn icon={Calendar}    label="Bookings"      color="#d97706"  bg="rgba(245,158,11,0.15)"    onClick={()=>onNavigate('bookings')} />
              <QuickBtn icon={UserPlus}    label="Users"         color="#15803d"  bg="rgba(34,197,94,0.15)"     onClick={()=>onNavigate('users')} />
              <QuickBtn icon={BarChart2}   label="Analytics"     color="#7c3aed"  bg="rgba(139,92,246,0.15)"    onClick={()=>onNavigate('analytics')} />
            </>}
          </div>
        </div>
      </div>

      {/* ── KPI CARDS ── */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:'14px', marginBottom:'24px' }}>
        {kpiCards.map(c => <KpiCard key={c.label} {...c} />)}
      </div>

      {/* ── BOTTOM ROW ── */}
      <div style={{ display:'grid', gridTemplateColumns:'340px 1fr', gap:'20px', marginBottom:'24px' }}>

        {/* BOOKING STATUS */}
        <div style={{ background:'white', borderRadius:'16px', padding:'24px', border:'1px solid #e2e8f0' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'20px' }}>
            <h3 style={{ fontWeight:800, color:'#0f172a', fontSize:'0.95rem' }}>Booking Status</h3>
            <span style={{ fontSize:'0.72rem', color:'#94a3b8', fontWeight:600 }}>{bookings.length} total</span>
          </div>
          {bookings.length === 0 ? (
            <div style={{ textAlign:'center', padding:'24px 0', color:'#94a3b8' }}>
              <Calendar size={28} style={{ margin:'0 auto 8px', opacity:0.3 }} />
              <div style={{ fontSize:'0.82rem' }}>No bookings yet</div>
            </div>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:'14px' }}>
              {statusBreakdown.map(s => (
                <div key={s.label}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'5px' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:'7px' }}>
                      <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:s.color }} />
                      <span style={{ fontSize:'0.82rem', fontWeight:600, color:'#374151' }}>{s.label}</span>
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:'6px' }}>
                      <span style={{ fontSize:'0.8rem', fontWeight:800, color:s.color }}>{s.count}</span>
                      <span style={{ fontSize:'0.7rem', color:'#94a3b8' }}>{s.pct}%</span>
                    </div>
                  </div>
                  <div style={{ height:'7px', borderRadius:'99px', background:'#f1f5f9', overflow:'hidden' }}>
                    <div style={{ height:'100%', width:`${s.pct}%`, background:s.color, borderRadius:'99px', transition:'width 1s ease' }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RECENT BOOKINGS */}
        <div style={{ background:'white', borderRadius:'16px', padding:'24px', border:'1px solid #e2e8f0', overflow:'hidden' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'16px' }}>
            <h3 style={{ fontWeight:800, color:'#0f172a', fontSize:'0.95rem' }}>Recent Bookings</h3>
            {onNavigate && <button onClick={()=>onNavigate('bookings')} style={{ fontSize:'0.75rem', color:'#0ea5e9', fontWeight:700, background:'none', border:'none', cursor:'pointer', fontFamily:FONT }}>View all →</button>}
          </div>
          {derived.recent.length === 0 ? (
            <div style={{ textAlign:'center', padding:'36px', color:'#94a3b8' }}>
              <Zap size={32} style={{ margin:'0 auto 10px', opacity:0.25 }} />
              <div style={{ fontWeight:600, fontSize:'0.875rem' }}>No bookings yet</div>
              <div style={{ fontSize:'0.8rem', marginTop:'4px' }}>They'll appear here when customers book tours</div>
            </div>
          ) : (
            <div style={{ overflowX:'auto' }}>
              <table style={{ width:'100%', borderCollapse:'collapse' }}>
                <thead>
                  <tr style={{ background:'#f8fafc' }}>
                    {['#Ref','Tour','Customer','Amount','Status','Date'].map(h => (
                      <th key={h} style={{ padding:'9px 12px', textAlign:'left', fontSize:'0.68rem', fontWeight:700, color:'#94a3b8', letterSpacing:'0.06em', textTransform:'uppercase', whiteSpace:'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {derived.recent.map((b,i) => {
                    const st = STATUS_STYLES[b.status] || STATUS_STYLES.default
                    return (
                      <tr key={b._id} style={{ borderTop:'1px solid #f8fafc', background:i%2===0?'white':'#fafbfc' }}
                        onMouseEnter={e=>e.currentTarget.style.background='#f0f9ff'}
                        onMouseLeave={e=>e.currentTarget.style.background=i%2===0?'white':'#fafbfc'}>
                        <td style={{ padding:'10px 12px', fontSize:'0.75rem', color:'#94a3b8', fontFamily:'monospace' }}>{(b.bookingReference||b._id)?.slice(-7)}</td>
                        <td style={{ padding:'10px 12px', fontSize:'0.82rem', color:'#0f172a', fontWeight:600, maxWidth:'150px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{b.tourName||'—'}</td>
                        <td style={{ padding:'10px 12px', fontSize:'0.82rem', color:'#475569' }}>{b.customerName||b.firstName||'—'}</td>
                        <td style={{ padding:'10px 12px', fontSize:'0.85rem', fontWeight:800, color:'#0f172a' }}>{b.totalPrice||b.totalAmount ? fmt(b.totalPrice||b.totalAmount) : '—'}</td>
                        <td style={{ padding:'10px 12px' }}>
                          <span style={{ padding:'3px 10px', borderRadius:'20px', fontSize:'0.7rem', fontWeight:700, background:st.bg, color:st.color, textTransform:'capitalize' }}>{b.status}</span>
                        </td>
                        <td style={{ padding:'10px 12px', fontSize:'0.75rem', color:'#94a3b8', whiteSpace:'nowrap' }}>{b.createdAt ? new Date(b.createdAt).toLocaleDateString('en-GB',{day:'numeric',month:'short'}) : '—'}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* ── TOP TOURS ── */}
      {derived.topTours.length > 0 && (
        <div style={{ background:'white', borderRadius:'16px', padding:'24px', border:'1px solid #e2e8f0' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'16px' }}>
            <h3 style={{ fontWeight:800, color:'#0f172a', fontSize:'0.95rem' }}>Top Tours by Bookings</h3>
            {onNavigate && <button onClick={()=>onNavigate('tours')} style={{ fontSize:'0.75rem', color:'#0ea5e9', fontWeight:700, background:'none', border:'none', cursor:'pointer', fontFamily:FONT }}>Manage tours →</button>}
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:'12px' }}>
            {derived.topTours.map((t,i) => (
              <div key={t._id} style={{ display:'flex', alignItems:'center', gap:'12px', padding:'14px 16px', borderRadius:'12px', border:'1px solid #f1f5f9', background:'#fafbfc', transition:'all 0.18s' }}
                onMouseEnter={e=>{ e.currentTarget.style.borderColor='#0ea5e9'; e.currentTarget.style.background='#f0f9ff' }}
                onMouseLeave={e=>{ e.currentTarget.style.borderColor='#f1f5f9'; e.currentTarget.style.background='#fafbfc' }}>
                <div style={{ width:'32px', height:'32px', borderRadius:'8px', background:['#e0f2fe','#dcfce7','#ede9fe','#fef3c7'][i], display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <span style={{ fontWeight:900, fontSize:'0.85rem', color:['#0369a1','#15803d','#7c3aed','#d97706'][i] }}>#{i+1}</span>
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:700, fontSize:'0.85rem', color:'#0f172a', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{t.name}</div>
                  <div style={{ fontSize:'0.72rem', color:'#94a3b8', marginTop:'1px' }}>{t.destinationCountry} · {t.durationDays}d</div>
                </div>
                <div style={{ textAlign:'right', flexShrink:0 }}>
                  <div style={{ fontWeight:800, fontSize:'0.9rem', color:'#0f172a' }}>{t.bCount}</div>
                  <div style={{ fontSize:'0.68rem', color:'#94a3b8' }}>bookings</div>
                </div>
                {t.averageRating > 0 && (
                  <div style={{ display:'flex', alignItems:'center', gap:'3px', fontSize:'0.72rem', fontWeight:700, color:'#d97706', flexShrink:0 }}>
                    <Star size={11} fill="#d97706" />{t.averageRating.toFixed(1)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
})

SystemStats.displayName = 'SystemStats'
export default SystemStats
