import React, { useMemo } from 'react'
import { useBookings, useTours } from '../../hooks/useConvex'
import { TrendingUp, DollarSign, Users, Package, Calendar, CheckCircle, Clock, XCircle, BarChart2, Award } from 'lucide-react'

const FONT = "'Inter', system-ui, sans-serif"
const fmt = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n || 0)

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const RANK_COLORS = ['#f59e0b','#94a3b8','#cd7c2f','#64748b','#64748b']
const RANK_BG    = ['#fef3c7','#f1f5f9','#fff7ed','#f8fafc','#f8fafc']

const Analytics = () => {
  const bookingsRaw = useBookings(undefined) ?? []
  const toursRaw    = useTours() ?? []

  const stats = useMemo(() => {
    const total     = bookingsRaw.length
    const confirmed = bookingsRaw.filter(b => ['confirmed','paid','completed'].includes(b.status)).length
    const pending   = bookingsRaw.filter(b => b.status === 'pending').length
    const cancelled = bookingsRaw.filter(b => b.status === 'cancelled').length
    const completed = bookingsRaw.filter(b => b.status === 'completed').length
    const revenue   = bookingsRaw.filter(b => b.status !== 'cancelled').reduce((s,b) => s + (b.totalAmount||b.totalPrice||0), 0)
    const commission= bookingsRaw.filter(b => b.status !== 'cancelled').reduce((s,b) => s + (b.commissionAmount||0), 0)
    const activeTours = toursRaw.filter(t => t.status === 'active').length

    const byMonth = {}
    bookingsRaw.forEach(b => {
      const d = new Date(b.createdAt)
      const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`
      if (!byMonth[key]) byMonth[key] = { count:0, revenue:0, month: d.getMonth() }
      byMonth[key].count++
      byMonth[key].revenue += (b.totalAmount||b.totalPrice||0)
    })
    const monthlyData = Object.entries(byMonth).sort(([a],[b])=>a.localeCompare(b)).slice(-6)

    const byTour = {}
    bookingsRaw.forEach(b => {
      const tour = toursRaw.find(t => t._id === b.tourId)
      const name = tour?.name || 'Unknown Tour'
      if (!byTour[name]) byTour[name] = { count:0, revenue:0 }
      byTour[name].count++
      byTour[name].revenue += (b.totalAmount||b.totalPrice||0)
    })
    const topTours = Object.entries(byTour).sort((a,b)=>b[1].count-a[1].count).slice(0,5)

    return { total, confirmed, pending, cancelled, completed, revenue, commission, activeTours, monthlyData, topTours }
  }, [bookingsRaw, toursRaw])

  const kpis = [
    { label:'Total Revenue',    value: fmt(stats.revenue),    icon: DollarSign,  color:'#10b981', bg:'#dcfce7', grad:'linear-gradient(135deg,#10b981,#059669)' },
    { label:'Total Bookings',   value: stats.total,           icon: Calendar,    color:'#0ea5e9', bg:'#e0f2fe', grad:'linear-gradient(135deg,#0ea5e9,#0369a1)' },
    { label:'Confirmed',        value: stats.confirmed,       icon: CheckCircle, color:'#22c55e', bg:'#dcfce7', grad:'linear-gradient(135deg,#22c55e,#16a34a)' },
    { label:'Pending',          value: stats.pending,         icon: Clock,       color:'#f59e0b', bg:'#fef3c7', grad:'linear-gradient(135deg,#f59e0b,#d97706)' },
    { label:'Cancelled',        value: stats.cancelled,       icon: XCircle,     color:'#ef4444', bg:'#fee2e2', grad:'linear-gradient(135deg,#ef4444,#dc2626)' },
    { label:'Active Tours',     value: stats.activeTours,     icon: Package,     color:'#8b5cf6', bg:'#ede9fe', grad:'linear-gradient(135deg,#8b5cf6,#7c3aed)' },
    { label:'Commission',       value: fmt(stats.commission), icon: TrendingUp,  color:'#0369a1', bg:'#e0f2fe', grad:'linear-gradient(135deg,#0ea5e9,#6366f1)' },
    { label:'Total Customers',  value: stats.total,           icon: Users,       color:'#ec4899', bg:'#fce7f3', grad:'linear-gradient(135deg,#ec4899,#db2777)' },
  ]

  const maxRev  = Math.max(...stats.monthlyData.map(([,d])=>d.revenue), 1)
  const maxTour = Math.max(...stats.topTours.map(([,d])=>d.count), 1)

  const statusRows = [
    { label:'Pending',   count: stats.pending,   pct: stats.total ? Math.round(stats.pending/stats.total*100) : 0,   color:'#f59e0b', bg:'#fef3c7' },
    { label:'Confirmed', count: stats.confirmed, pct: stats.total ? Math.round(stats.confirmed/stats.total*100) : 0, color:'#10b981', bg:'#dcfce7' },
    { label:'Completed', count: stats.completed, pct: stats.total ? Math.round(stats.completed/stats.total*100) : 0, color:'#6366f1', bg:'#ede9fe' },
    { label:'Cancelled', count: stats.cancelled, pct: stats.total ? Math.round(stats.cancelled/stats.total*100) : 0, color:'#ef4444', bg:'#fee2e2' },
  ]

  return (
    <div style={{ fontFamily: FONT }}>

      {/* ── HERO HEADER ── */}
      <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#0ea5e9 100%)', borderRadius:'20px', padding:'28px 32px', marginBottom:'28px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-30px', right:'-30px', width:'180px', height:'180px', borderRadius:'50%', background:'rgba(255,255,255,0.04)' }} />
        <div style={{ position:'absolute', bottom:'-20px', right:'120px', width:'120px', height:'120px', borderRadius:'50%', background:'rgba(255,255,255,0.03)' }} />
        <div style={{ position:'relative', zIndex:1, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div>
            <div style={{ fontSize:'0.7rem', fontWeight:700, color:'rgba(255,255,255,0.45)', letterSpacing:'0.12em', marginBottom:'6px' }}>ANALYTICS</div>
            <h1 style={{ fontSize:'1.75rem', fontWeight:900, color:'white', letterSpacing:'-0.02em', marginBottom:'4px' }}>Revenue Overview</h1>
            <p style={{ color:'rgba(255,255,255,0.5)', fontSize:'0.875rem' }}>Bookings, revenue &amp; tour performance</p>
          </div>
          <div style={{ display:'flex', gap:'16px' }}>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:'2rem', fontWeight:900, color:'white', lineHeight:1 }}>{fmt(stats.revenue)}</div>
              <div style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.5)', marginTop:'4px' }}>Total Revenue</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── KPI CARDS ── */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(175px,1fr))', gap:'14px', marginBottom:'24px' }}>
        {kpis.map(k => {
          const Icon = k.icon
          return (
            <div key={k.label}
              style={{ background:'white', borderRadius:'14px', padding:'20px', border:'1px solid #e2e8f0', cursor:'default', transition:'all 0.2s' }}
              onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 12px 28px rgba(0,0,0,0.09)' }}
              onMouseLeave={e=>{ e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none' }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'14px' }}>
                <span style={{ fontSize:'0.75rem', color:'#94a3b8', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.04em' }}>{k.label}</span>
                <div style={{ width:'36px', height:'36px', borderRadius:'10px', background:k.grad, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:`0 4px 10px ${k.color}40` }}>
                  <Icon size={17} style={{ color:'white' }} />
                </div>
              </div>
              <div style={{ fontSize:'1.6rem', fontWeight:900, color:'#0f172a', lineHeight:1 }}>{k.value}</div>
            </div>
          )
        })}
      </div>

      {/* ── CHARTS ROW ── */}
      <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:'20px', marginBottom:'20px' }}>

        {/* BAR CHART */}
        <div style={{ background:'white', borderRadius:'16px', padding:'24px', border:'1px solid #e2e8f0' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'24px' }}>
            <div>
              <h3 style={{ fontWeight:800, color:'#0f172a', fontSize:'1rem', marginBottom:'2px' }}>Monthly Revenue</h3>
              <p style={{ color:'#94a3b8', fontSize:'0.78rem' }}>Last 6 months</p>
            </div>
            <div style={{ width:'32px', height:'32px', borderRadius:'8px', background:'#e0f2fe', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <BarChart2 size={16} style={{ color:'#0ea5e9' }} />
            </div>
          </div>
          {stats.monthlyData.length === 0 ? (
            <div style={{ textAlign:'center', color:'#94a3b8', padding:'48px 0', fontSize:'0.875rem' }}>No data yet — bookings will appear here</div>
          ) : (
            <div style={{ display:'flex', alignItems:'flex-end', gap:'10px', height:'180px', paddingBottom:'4px' }}>
              {stats.monthlyData.map(([month, data]) => {
                const h = Math.max((data.revenue/maxRev)*150, 6)
                const mo = MONTH_NAMES[parseInt(month.slice(5))-1]
                return (
                  <div key={month} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:'6px' }}>
                    <span style={{ fontSize:'0.65rem', color:'#64748b', fontWeight:700 }}>{data.revenue>0?fmt(data.revenue):''}</span>
                    <div style={{ width:'100%', background:'linear-gradient(180deg,#38bdf8,#0369a1)', borderRadius:'8px 8px 0 0', height:`${h}px`, transition:'height 0.5s ease', position:'relative', overflow:'hidden' }}>
                      <div style={{ position:'absolute', inset:0, background:'linear-gradient(180deg,rgba(255,255,255,0.15),transparent)' }} />
                    </div>
                    <span style={{ fontSize:'0.7rem', color:'#94a3b8', fontWeight:600 }}>{mo}</span>
                    <span style={{ fontSize:'0.65rem', color:'#cbd5e1' }}>{data.count}bk</span>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* STATUS BREAKDOWN */}
        <div style={{ background:'white', borderRadius:'16px', padding:'24px', border:'1px solid #e2e8f0' }}>
          <div style={{ marginBottom:'20px' }}>
            <h3 style={{ fontWeight:800, color:'#0f172a', fontSize:'1rem', marginBottom:'2px' }}>Booking Status</h3>
            <p style={{ color:'#94a3b8', fontSize:'0.78rem' }}>Distribution of all bookings</p>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:'14px' }}>
            {statusRows.map(s => (
              <div key={s.label}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'6px' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                    <div style={{ width:'10px', height:'10px', borderRadius:'50%', background:s.color }} />
                    <span style={{ fontSize:'0.83rem', fontWeight:600, color:'#374151' }}>{s.label}</span>
                  </div>
                  <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                    <span style={{ fontSize:'0.83rem', fontWeight:700, color:s.color }}>{s.count}</span>
                    <span style={{ fontSize:'0.72rem', padding:'2px 7px', borderRadius:'12px', background:s.bg, color:s.color, fontWeight:700 }}>{s.pct}%</span>
                  </div>
                </div>
                <div style={{ height:'8px', background:'#f1f5f9', borderRadius:'99px', overflow:'hidden' }}>
                  <div style={{ height:'100%', width:`${s.pct}%`, background:s.color, borderRadius:'99px', transition:'width 0.8s ease' }} />
                </div>
              </div>
            ))}
          </div>
          {stats.total === 0 && <p style={{ textAlign:'center', color:'#94a3b8', padding:'32px 0', fontSize:'0.875rem' }}>No bookings yet</p>}
        </div>
      </div>

      {/* ── TOP TOURS LEADERBOARD ── */}
      <div style={{ background:'white', borderRadius:'16px', padding:'24px', border:'1px solid #e2e8f0' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'20px' }}>
          <div>
            <h3 style={{ fontWeight:800, color:'#0f172a', fontSize:'1rem', marginBottom:'2px' }}>Top Tours by Bookings</h3>
            <p style={{ color:'#94a3b8', fontSize:'0.78rem' }}>Ranked by number of bookings</p>
          </div>
          <div style={{ width:'32px', height:'32px', borderRadius:'8px', background:'#fef3c7', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Award size={16} style={{ color:'#d97706' }} />
          </div>
        </div>
        {stats.topTours.length === 0 ? (
          <div style={{ textAlign:'center', color:'#94a3b8', padding:'40px 0', fontSize:'0.875rem' }}>No bookings yet — top tours will appear here</div>
        ) : (
          <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
            {stats.topTours.map(([name, data], idx) => (
              <div key={name} style={{ display:'flex', alignItems:'center', gap:'14px', padding:'12px 14px', borderRadius:'10px', background: idx===0?'#fffbeb':'#fafafa', border:`1px solid ${idx===0?'#fde68a':'#f1f5f9'}` }}>
                <div style={{ width:'32px', height:'32px', borderRadius:'8px', background:RANK_BG[idx], display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.85rem', fontWeight:900, color:RANK_COLORS[idx], flexShrink:0 }}>
                  {idx+1}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:'0.875rem', fontWeight:700, color:'#0f172a', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', marginBottom:'4px' }}>{name}</div>
                  <div style={{ height:'5px', background:'#e2e8f0', borderRadius:'99px', overflow:'hidden' }}>
                    <div style={{ height:'100%', width:`${(data.count/maxTour)*100}%`, background:`linear-gradient(90deg,${RANK_COLORS[idx]},${RANK_COLORS[idx]}99)`, borderRadius:'99px' }} />
                  </div>
                </div>
                <div style={{ textAlign:'right', flexShrink:0 }}>
                  <div style={{ fontSize:'0.875rem', fontWeight:800, color:'#0f172a' }}>{data.count}</div>
                  <div style={{ fontSize:'0.7rem', color:'#94a3b8' }}>bookings</div>
                </div>
                <div style={{ textAlign:'right', flexShrink:0 }}>
                  <div style={{ fontSize:'0.875rem', fontWeight:700, color:'#10b981' }}>{fmt(data.revenue)}</div>
                  <div style={{ fontSize:'0.7rem', color:'#94a3b8' }}>revenue</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Analytics
