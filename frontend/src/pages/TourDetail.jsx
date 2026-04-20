import React, { useState, useContext, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTourById } from '../hooks/useConvex'
import { AuthContext } from '../context/AuthContext'
import { useRequireSubscription } from '../hooks/useRequireSubscription'
import LoadingSpinner from '../components/LoadingSpinner'
import { MapPin, Clock, Users, Star, Calendar, CheckCircle, AlertCircle, Check, X, Shield, Tag, Globe, ChevronDown, ChevronUp, Award, Zap, Heart, Mountain, Coffee, Camera, Leaf, Sun } from 'lucide-react'

const FONT = "'Inter', system-ui, -apple-system, sans-serif"
const safeJson = (s, fb) => { if (!s) return fb; try { return JSON.parse(s) ?? fb } catch { return fb } }
const getImageSrc = (u) => { if (!u) return null; if (u.startsWith('data:') || u.startsWith('http')) return u; if (u.startsWith('/') && /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(u)) return u; return `data:image/jpeg;base64,${u}` }
const ICON_MAP = { mountain: Mountain, coffee: Coffee, camera: Camera, heart: Heart, award: Award, zap: Zap, leaf: Leaf, sun: Sun, shield: Shield, star: Star, map: MapPin, users: Users, globe: Globe, clock: Clock, check: Check }
const getIcon = (name) => { if (!name) return Award; return ICON_MAP[name.toLowerCase().replace(/[^a-z]/g, '')] || Award }

const SH = ({title, subtitle}) => (
  <div style={{textAlign:'center',marginBottom:'48px',fontFamily:FONT}}>
    <h2 style={{fontSize:'clamp(1.8rem,3.5vw,2.5rem)',fontWeight:800,color:'#0f3556',marginBottom:'12px',lineHeight:1.2}}>{title}</h2>
    {subtitle && <p style={{fontSize:'1rem',color:'#64748b',maxWidth:'600px',margin:'0 auto',lineHeight:1.7}}>{subtitle}</p>}
  </div>
)

const TourDetail = () => {
  const { tourId } = useParams()
  const navigate = useNavigate()
  const { user } = useContext(AuthContext)
  const { subscription, requireSubscription } = useRequireSubscription()
  const [step, setStep] = useState(1)
  const [bookForm, setBookForm] = useState({ fullName:'', email:'', whatsapp:'', nationality:'', travelDate:'', adults:'1', children:'0', preferredDate:'', dietary:'', medical:'', emergencyName:'', emergencyPhone:'', specialRequests:'', hearAbout:'' })
  const [bookSubmitted, setBookSubmitted] = useState(false)

  const tour = useTourById(tourId)

  useEffect(() => { if (!subscription) requireSubscription() }, [subscription, requireSubscription])

  const setBF = (k,v) => setBookForm(p=>({...p,[k]:v}))
  const scrollTo = (id) => { const el = document.getElementById(id); if(el) el.scrollIntoView({behavior:'smooth'}) }
  const STEPS = ['Personal Info','Travel Details','Requirements','Confirmation']

  const DC = { easy: { color: '#16a34a', bg: '#dcfce7', label: 'Easy' }, moderate: { color: '#d97706', bg: '#fef3c7', label: 'Moderate' }, challenging: { color: '#dc2626', bg: '#fee2e2', label: 'Challenging' }, extreme: { color: '#7c3aed', bg: '#f5f3ff', label: 'Extreme' } }

  if (tour === undefined) return <LoadingSpinner size="sm" text="Loading tour details..." fullHeight={true} />
  if (!subscription) return <LoadingSpinner size="sm" text="Subscription required to view tour details..." fullHeight={true} />

  // null = loaded but not found
  if (!tour) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', paddingTop: '120px' }}>
        <div style={{ textAlign: 'center', maxWidth: '400px', padding: '24px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
            <AlertCircle size={28} style={{ color: '#dc2626' }} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '12px', fontFamily: FONT }}>Tour Not Found</h2>
          <p style={{ color: '#587089', marginBottom: '24px', fontFamily: FONT }}>This tour may have been removed or the link is incorrect.</p>
          <button
            onClick={() => navigate('/tours')}
            style={{ padding: '12px 28px', background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)', color: 'white', border: 'none', borderRadius: '9999px', fontWeight: 700, cursor: 'pointer', fontFamily: FONT, fontSize: '0.95rem', boxShadow: '0 4px 16px rgba(14,165,233,0.3)' }}
          >
            Browse All Tours
          </button>
        </div>
      </div>
    )
  }

  const diff = DC[tour.difficultyLevel] || DC.moderate
  const featureList = (() => { const f = safeJson(tour.tourFeaturesJson, []); return Array.isArray(f) ? f : [] })()
  const benefitList = (() => { const b = safeJson(tour.benefitsJson, []); return Array.isArray(b) ? b : [] })()
  const highlightList = (() => { const h = safeJson(tour.tourHighlightsJson, []); return Array.isArray(h) ? h : [] })()
  const daysList = (() => { const d = safeJson(tour.itineraryDaysJson, []); return Array.isArray(d) ? d : [] })()
  const tiersList = (() => { const t = safeJson(tour.pricingTiersJson, []); return Array.isArray(t) ? t : [] })()
  const reviewList = (() => { const r = safeJson(tour.reviewsJson, []); return Array.isArray(r) ? r : [] })()
  const requirements = safeJson(tour.requirementsJson, {})
  const heroTitle = tour.heroTitle || tour.name
  const heroDesc = tour.heroDescription || tour.shortDescription || tour.description

  const handleBookNow = () => {
    requireSubscription(() => { if (user) navigate('/booking/' + tourId); else navigate('/login') })
  }

  return (
    <div style={{background:'white',minHeight:'100vh',fontFamily:FONT}}>

      {/* â”€â”€ 3. HERO â”€â”€ */}
      <div style={{background:'white',padding:'80px 0'}}>
        <div style={{maxWidth:'1200px',margin:'0 auto',padding:'0 20px'}}>
          {(tour.heroEyebrow||tour.tourCode) && (
            <div style={{textAlign:'center',marginBottom:'16px'}}>
              <span style={{display:'inline-flex',alignItems:'center',gap:'6px',padding:'6px 18px',borderRadius:'9999px',background:'#e0f2fe',color:'#0369a1',fontSize:'0.75rem',fontWeight:700,letterSpacing:'0.08em',textTransform:'uppercase'}}>
                <Zap size={12}/>{tour.heroEyebrow||`Tour Code: ${tour.tourCode}`}
              </span>
            </div>
          )}
          <h1 style={{textAlign:'center',fontSize:'clamp(2.2rem,5vw,3.8rem)',fontWeight:800,color:'#0f3556',marginBottom:'20px',lineHeight:1.1,letterSpacing:'-0.02em'}}>{heroTitle}</h1>
          {heroDesc && <p style={{textAlign:'center',fontSize:'1.05rem',color:'#64748b',maxWidth:'700px',margin:'0 auto 32px',lineHeight:1.8}}>{heroDesc}</p>}
          {featureList.length>0 && (
            <div style={{display:'flex',justifyContent:'center',flexWrap:'wrap',gap:'10px',marginBottom:'32px'}}>
              {featureList.map((f,i)=>{const text=typeof f==='string'?f:(f?.text||f?.label||''); const emoji=typeof f==='object'&&f?.icon&&f.icon.length<=4?f.icon:''; if(!text) return null; return (
                <span key={i} style={{display:'inline-flex',alignItems:'center',gap:'6px',padding:'9px 20px',borderRadius:'9999px',background:'#f0f9ff',border:'1px solid #bae6fd',color:'#0369a1',fontSize:'0.88rem',fontWeight:600}}>
                  {emoji&&<span>{emoji}</span>}{text}
                </span>
              )})}
            </div>
          )}
          <div style={{display:'flex',justifyContent:'center',gap:'14px',flexWrap:'wrap',marginBottom:'64px'}}>
            <button onClick={handleBookNow} style={{padding:'14px 32px',borderRadius:'8px',background:'linear-gradient(135deg,#0ea5e9,#0284c7)',color:'white',border:'none',fontWeight:700,cursor:'pointer',fontSize:'1rem',boxShadow:'0 4px 12px rgba(14,165,233,0.3)',transition:'all 0.3s ease'}} onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 8px 16px rgba(14,165,233,0.4)'}} onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 4px 12px rgba(14,165,233,0.3)'}}>Book This Trip</button>
            <button onClick={()=>scrollTo('itinerary-section')} style={{padding:'14px 32px',borderRadius:'8px',background:'white',color:'#0369a1',border:'2px solid #0369a1',fontWeight:700,cursor:'pointer',fontSize:'1rem',transition:'all 0.3s ease'}} onMouseEnter={e=>{e.currentTarget.style.background='#0369a1';e.currentTarget.style.color='white'}} onMouseLeave={e=>{e.currentTarget.style.background='white';e.currentTarget.style.color='#0369a1'}}>See Journey</button>
          </div>
          {(tour.destination||tour.travelStyle||tour.bestFor||tour.inclusionsSummary||tour.supportLevel||tour.bookingType) && (
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'16px'}}>
              {[{label:'Destination',value:tour.destination,IC:MapPin},{label:'Travel Style',value:tour.travelStyle,IC:Globe},{label:'Best For',value:tour.bestFor,IC:Users},{label:'Inclusions',value:tour.inclusionsSummary,IC:CheckCircle},{label:'Support',value:tour.supportLevel,IC:Shield},{label:'Booking Type',value:tour.bookingType,IC:Calendar}].filter(b=>b.value).map(b=>(
                <div key={b.label} style={{background:'#f8fafc',border:'1px solid #e2e8f0',borderRadius:'12px',padding:'18px 20px'}}>
                  <div style={{display:'flex',alignItems:'center',gap:'8px',marginBottom:'6px'}}>
                    <b.IC size={14} style={{color:'#0ea5e9',flexShrink:0}}/>
                    <span style={{fontSize:'0.68rem',fontWeight:700,color:'#94a3b8',textTransform:'uppercase',letterSpacing:'0.06em'}}>{b.label}</span>
                  </div>
                  <p style={{fontWeight:700,color:'#0f3556',fontSize:'0.9rem',margin:0}}>{b.value}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* â”€â”€ 4. HIGHLIGHTS â”€â”€ */}
      {(benefitList.length>0||highlightList.length>0) && (
        <div style={{background:'linear-gradient(135deg,rgba(6,182,212,0.07) 0%,rgba(14,165,233,0.05) 50%,rgba(30,64,175,0.07) 100%)',padding:'80px 0'}}>
          <div style={{maxWidth:'1200px',margin:'0 auto',padding:'0 20px'}}>
            <SH title="Why Choose This Tour?" subtitle="Everything you need for an unforgettable journey, thoughtfully curated and expertly managed." />
            {benefitList.length>0 && (
              <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:'24px',marginBottom:highlightList.length?'48px':0}}>
                {benefitList.map((b,i)=>{const IC=getIcon(b?.icon); return (
                  <div key={i} style={{background:'white',borderRadius:'16px',padding:'28px',boxShadow:'0 4px 12px rgba(0,0,0,0.06)',display:'flex',gap:'18px',alignItems:'flex-start',transition:'all 0.3s ease'}} onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 8px 24px rgba(0,0,0,0.1)'}} onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 4px 12px rgba(0,0,0,0.06)'}}>
                    <div style={{width:'52px',height:'52px',borderRadius:'14px',background:'linear-gradient(135deg,#0ea5e9,#0369a1)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}><IC size={24} style={{color:'white'}}/></div>
                    <div><h3 style={{fontWeight:700,color:'#0f3556',fontSize:'1rem',marginBottom:'6px'}}>{b?.title||''}</h3>{b?.description&&<p style={{fontSize:'0.875rem',color:'#64748b',lineHeight:1.65,margin:0}}>{b.description}</p>}</div>
                  </div>
                )})}
              </div>
            )}
            {highlightList.length>0 && (
              <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:'24px'}}>
                {highlightList.map((h,i)=>{const IC=getIcon(h?.icon); const img=getImageSrc(h?.image); return (
                  <div key={i} style={{background:'white',borderRadius:'16px',overflow:'hidden',boxShadow:'0 4px 12px rgba(0,0,0,0.08)',transition:'all 0.3s ease'}} onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 8px 24px rgba(0,0,0,0.15)'}} onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 4px 12px rgba(0,0,0,0.08)'}}>
                    {img?<img src={img} alt={h.title||''} style={{width:'100%',height:'220px',objectFit:'cover'}} onError={e=>e.currentTarget.style.display='none'}/>:<div style={{height:'220px',background:'linear-gradient(135deg,#0ea5e9,#0369a1)',display:'flex',alignItems:'center',justifyContent:'center'}}><IC size={60} style={{color:'rgba(255,255,255,0.65)'}}/></div>}
                    <div style={{padding:'24px'}}>
                      {h?.badge&&<span style={{display:'inline-block',padding:'3px 10px',borderRadius:'9999px',background:'#e0f2fe',color:'#0369a1',fontSize:'0.68rem',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:'10px'}}>{h.badge}</span>}
                      <h3 style={{fontWeight:700,color:'#0f3556',fontSize:'1rem',marginBottom:'8px'}}>{h?.title||''}</h3>
                      {h?.description&&<p style={{fontSize:'0.85rem',color:'#64748b',lineHeight:1.65,margin:0}}>{h.description}</p>}
                    </div>
                  </div>
                )})}
              </div>
            )}
          </div>
        </div>
      )}

      {/* â”€â”€ 5. ITINERARY â”€â”€ */}
      {daysList.length>0 && (
        <div id="itinerary-section" style={{background:'white',padding:'80px 0'}}>
          <div style={{maxWidth:'1200px',margin:'0 auto',padding:'0 20px'}}>
            <SH title="Day-by-day itinerary" subtitle={tour.itinerarySubtitle||`Structured for comfort, and our expert programme carefully contributes to deep wildlife immersion and precious safari closure.`} />
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'20px'}}>
              {daysList.map((d,i)=>{
                const dn=d?.day_number!==undefined?d.day_number:(i+1)
                const img=getImageSrc(d?.day_image)
                return (
                  <div key={i} style={{background:'linear-gradient(135deg,#0ea5e9 0%,#0284c7 50%,#0369a1 100%)',borderRadius:'16px',overflow:'hidden',boxShadow:'0 4px 12px rgba(0,0,0,0.1)',transition:'all 0.3s ease'}} onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)';e.currentTarget.style.boxShadow='0 8px 24px rgba(0,0,0,0.15)'}} onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 4px 12px rgba(0,0,0,0.1)'}}>
                    {img?<img src={img} alt={d?.day_title||`Day ${dn}`} style={{width:'100%',height:'200px',objectFit:'cover'}} onError={e=>e.currentTarget.style.display='none'}/>:<div style={{height:'100px',display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(0,0,0,0.12)'}}><span style={{fontSize:'2.2rem',fontWeight:900,color:'rgba(255,255,255,0.4)'}}>D{dn}</span></div>}
                    <div style={{padding:'20px'}}>
                      {d?.day_label&&<span style={{display:'inline-block',padding:'4px 10px',borderRadius:'6px',background:'rgba(255,255,255,0.92)',color:'#0369a1',fontSize:'0.68rem',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.05em',marginBottom:'10px'}}>{d.day_label}</span>}
                      <div style={{fontSize:'0.7rem',fontWeight:700,color:'rgba(255,255,255,0.65)',textTransform:'uppercase',letterSpacing:'0.08em',marginBottom:'5px'}}>Day {dn}</div>
                      <h3 style={{fontWeight:700,color:'white',fontSize:'0.95rem',lineHeight:1.3,marginBottom:'8px'}}>{d?.day_title||`Day ${dn}`}</h3>
                      {d?.day_description&&<p style={{fontSize:'0.78rem',color:'rgba(255,255,255,0.82)',lineHeight:1.6,margin:0}}>{d.day_description.length>110?d.day_description.substring(0,110)+'â€¦':d.day_description}</p>}
                      {d?.day_timing&&<div style={{display:'flex',alignItems:'center',gap:'5px',marginTop:'10px'}}><Clock size={12} style={{color:'rgba(255,255,255,0.65)'}}/><span style={{fontSize:'0.73rem',color:'rgba(255,255,255,0.8)',fontWeight:600}}>{d.day_timing}</span></div>}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* â”€â”€ 6. PRICING â”€â”€ */}
      {(tiersList.length>0||tour.inclusions||tour.exclusions) && (
        <div style={{background:'linear-gradient(135deg,rgba(6,182,212,0.07) 0%,rgba(14,165,233,0.05) 50%,rgba(30,64,175,0.07) 100%)',padding:'80px 0'}}>
          <div style={{maxWidth:'1200px',margin:'0 auto',padding:'0 20px'}}>
            <SH title="Premium Pricing" subtitle={`Pricing shown per person (${tiersList[0]?.currency||'USD'}). Permits Included. Weekly cycle (Sunday-Sunday). Original pricing preserved.`} />

            {/* 3-col: up to 2 tier cards + Notes card */}
            {tiersList.length>0 && (
              <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'24px',marginBottom:'48px',alignItems:'start'}}>
                {tiersList.slice(0,2).map((t,i)=>{
                  const hl=t?.is_highlighted||false
                  const tf=Array.isArray(t?.features)?t.features:[]
                  const gs=t?.group_size||(t?.min_guests&&t?.max_guests?`${t.min_guests}-${t.max_guests}`:null)
                  const btnLabel=gs?`CHOOSE (${gs})`:'BOOK NOW'
                  return (
                    <div key={i} style={{position:'relative',background:'white',border:`2px solid ${hl?'#0ea5e9':'#e2e8f0'}`,borderRadius:'16px',padding:'28px',boxShadow:hl?'0 8px 24px rgba(14,165,233,0.2)':'0 2px 8px rgba(0,0,0,0.06)',transition:'all 0.3s ease'}} onMouseEnter={e=>{if(!hl){e.currentTarget.style.borderColor='#0ea5e9';e.currentTarget.style.boxShadow='0 8px 24px rgba(14,165,233,0.15)'}}} onMouseLeave={e=>{if(!hl){e.currentTarget.style.borderColor='#e2e8f0';e.currentTarget.style.boxShadow='0 2px 8px rgba(0,0,0,0.06)'}}}>
                      {hl&&<div style={{position:'absolute',top:'-13px',left:'50%',transform:'translateX(-50%)',padding:'4px 14px',borderRadius:'9999px',background:'linear-gradient(135deg,#f59e0b,#d97706)',color:'white',fontSize:'0.68rem',fontWeight:800,textTransform:'uppercase',letterSpacing:'0.06em',whiteSpace:'nowrap'}}>Most Popular</div>}
                      <p style={{fontSize:'0.72rem',fontWeight:700,color:'#64748b',textTransform:'uppercase',letterSpacing:'0.07em',marginBottom:'6px'}}>{t?.tier_name||`Option ${i+1}`}</p>
                      <div style={{marginBottom:'4px'}}><span style={{fontSize:'2.6rem',fontWeight:800,color:'#0f3556',lineHeight:1}}>${typeof t?.price_per_person==='number'?t.price_per_person.toLocaleString():(t?.price_per_person||'0')}</span></div>
                      <p style={{fontSize:'0.78rem',color:'#94a3b8',marginBottom:t?.tier_description?'10px':'16px'}}>per person + permits included</p>
                      {t?.tier_description&&<p style={{fontSize:'0.8rem',color:'#64748b',lineHeight:1.6,marginBottom:'16px',fontStyle:'italic'}}>{t.tier_description}</p>}
                      {tf.length>0&&<ul style={{listStyle:'none',padding:0,margin:'0 0 20px',display:'flex',flexDirection:'column',gap:'8px'}}>
                        {tf.map((f,fi)=><li key={fi} style={{display:'flex',gap:'8px',alignItems:'flex-start',fontSize:'0.83rem',color:'#334155'}}>
                          <Check size={14} style={{color:'#10b981',flexShrink:0,marginTop:'2px'}}/><span>{typeof f==='string'?f:(f?.text||'')}</span>
                        </li>)}
                      </ul>}
                      <button onClick={handleBookNow} style={{width:'100%',padding:'12px',borderRadius:'8px',background:hl?'linear-gradient(135deg,#0ea5e9,#0284c7)':'white',color:hl?'white':'#0369a1',border:`2px solid ${hl?'transparent':'#0369a1'}`,fontWeight:800,cursor:'pointer',fontSize:'0.8rem',letterSpacing:'0.05em',textTransform:'uppercase',transition:'all 0.25s ease'}} onMouseEnter={e=>{if(!hl){e.currentTarget.style.background='#0369a1';e.currentTarget.style.color='white'}}} onMouseLeave={e=>{if(!hl){e.currentTarget.style.background='white';e.currentTarget.style.color='#0369a1'}}}>{btnLabel}</button>
                    </div>
                  )
                })}

                {/* Notes / Requirements card */}
                <div style={{background:'white',borderRadius:'16px',padding:'28px',border:'1px solid #e2e8f0',boxShadow:'0 2px 8px rgba(0,0,0,0.06)'}}>
                  <h3 style={{fontWeight:700,color:'#0f3556',fontSize:'1rem',marginBottom:'20px'}}>Notes</h3>
                  <div style={{display:'flex',flexDirection:'column',gap:'16px'}}>
                    {(tiersList[0]?.single_supplement||requirements?.single_supplement)&&(
                      <div style={{display:'flex',gap:'10px',alignItems:'flex-start'}}>
                        <div style={{width:'6px',height:'6px',borderRadius:'50%',background:'#0ea5e9',marginTop:'7px',flexShrink:0}}/>
                        <div>
                          <p style={{fontSize:'0.75rem',fontWeight:700,color:'#0f3556',marginBottom:'2px'}}>Single supplement</p>
                          <p style={{fontSize:'0.8rem',color:'#64748b',lineHeight:1.5}}>{tiersList[0]?.currency||'USD'} {tiersList[0]?.single_supplement||requirements?.single_supplement}</p>
                        </div>
                      </div>
                    )}
                    {requirements?.optional_addon&&(
                      <div style={{display:'flex',gap:'10px',alignItems:'flex-start'}}>
                        <div style={{width:'6px',height:'6px',borderRadius:'50%',background:'#0ea5e9',marginTop:'7px',flexShrink:0}}/>
                        <div>
                          <p style={{fontSize:'0.75rem',fontWeight:700,color:'#0f3556',marginBottom:'2px'}}>Optional add-on</p>
                          <p style={{fontSize:'0.8rem',color:'#64748b',lineHeight:1.5}}>{requirements.optional_addon}</p>
                        </div>
                      </div>
                    )}
                    {(tour.depositPercent||tour.depositAmount)&&(
                      <div style={{display:'flex',gap:'10px',alignItems:'flex-start'}}>
                        <div style={{width:'6px',height:'6px',borderRadius:'50%',background:'#0ea5e9',marginTop:'7px',flexShrink:0}}/>
                        <div>
                          <p style={{fontSize:'0.75rem',fontWeight:700,color:'#0f3556',marginBottom:'2px'}}>Deposit</p>
                          <p style={{fontSize:'0.8rem',color:'#64748b',lineHeight:1.5}}>
                            {tour.depositAmount?`${tiersList[0]?.currency||'USD'} ${tour.depositAmount} to confirm`:`${tour.depositPercent}% deposit to secure your spot`}{requirements?.deposit_notes?` — ${requirements.deposit_notes}`:''}
                          </p>
                        </div>
                      </div>
                    )}
                    {requirements&&Object.keys(requirements).some(k=>k!=='single_supplement'&&k!=='optional_addon'&&k!=='deposit_notes'&&requirements[k])&&(
                      <div style={{marginTop:'4px',paddingTop:'14px',borderTop:'1px solid #f1f5f9'}}>
                        {[{label:'Minimum Age',value:requirements.min_age?`${requirements.min_age}+ yrs`:null},{label:'Fitness Level',value:requirements.fitness_level},{label:'Visa Required',value:requirements.visa_required},{label:'Vaccinations',value:requirements.vaccinations},{label:'Min Advance Booking',value:requirements.min_advance_booking?`${requirements.min_advance_booking} days`:null}].filter(r=>r.value).map(r=>(
                          <div key={r.label} style={{display:'flex',justifyContent:'space-between',fontSize:'0.78rem',marginBottom:'7px'}}>
                            <span style={{color:'#94a3b8',fontWeight:600}}>{r.label}</span>
                            <span style={{color:'#334155',fontWeight:700}}>{r.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div style={{marginTop:'20px',paddingTop:'16px',borderTop:'1px solid #f1f5f9'}}>
                    <button onClick={handleBookNow} style={{width:'100%',padding:'12px',borderRadius:'8px',background:'white',color:'#0369a1',border:'2px solid #0369a1',fontWeight:800,cursor:'pointer',fontSize:'0.8rem',letterSpacing:'0.05em',textTransform:'uppercase',transition:'all 0.25s ease'}} onMouseEnter={e=>{e.currentTarget.style.background='#0369a1';e.currentTarget.style.color='white'}} onMouseLeave={e=>{e.currentTarget.style.background='white';e.currentTarget.style.color='#0369a1'}}>REQUEST ADD-ON</button>
                  </div>
                </div>
              </div>
            )}

            {/* Inclusions / Exclusions */}
            {(tour.inclusions||tour.exclusions||tour.transport||tour.meals||tour.permits) && (
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'24px'}}>
                <div style={{background:'white',borderRadius:'16px',padding:'28px',boxShadow:'0 2px 8px rgba(0,0,0,0.06)'}}>
                  <h3 style={{fontWeight:700,color:'#0f3556',fontSize:'0.95rem',marginBottom:'14px',display:'flex',alignItems:'center',gap:'8px'}}><CheckCircle size={16} style={{color:'#10b981'}}/>What's Included</h3>
                  {[tour.transport,tour.meals,tour.permits,tour.experiences,...(tour.inclusions?tour.inclusions.split('\n'):[])].filter(Boolean).map((item,i)=>(
                    <div key={i} style={{display:'flex',gap:'8px',alignItems:'flex-start',marginBottom:'7px',fontSize:'0.83rem',color:'#334155'}}>
                      <Check size={13} style={{color:'#10b981',flexShrink:0,marginTop:'2px'}}/><span>{item.trim()}</span>
                    </div>
                  ))}
                </div>
                {tour.exclusions&&(
                  <div style={{background:'white',borderRadius:'16px',padding:'28px',boxShadow:'0 2px 8px rgba(0,0,0,0.06)'}}>
                    <h3 style={{fontWeight:700,color:'#0f3556',fontSize:'0.95rem',marginBottom:'14px',display:'flex',alignItems:'center',gap:'8px'}}><X size={16} style={{color:'#ef4444'}}/>Not Included</h3>
                    {tour.exclusions.split('\n').filter(Boolean).map((item,i)=>(
                      <div key={i} style={{display:'flex',gap:'8px',alignItems:'flex-start',marginBottom:'7px',fontSize:'0.83rem',color:'#334155'}}>
                        <X size={13} style={{color:'#ef4444',flexShrink:0,marginTop:'2px'}}/><span>{item.trim()}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* â”€â”€ 7. BOOKING FORM â”€â”€ */}
      <div id="booking-section" style={{background:'linear-gradient(135deg,rgba(6,182,212,0.05) 0%,rgba(14,165,233,0.04) 50%,rgba(30,64,175,0.05) 100%)',padding:'80px 0'}}>
        <div style={{maxWidth:'1200px',margin:'0 auto',padding:'0 20px'}}>
          <SH title="Request Your Booking" subtitle="Complete the form below and our team will confirm availability within 24 hours." />
          <div style={{display:'grid',gridTemplateColumns:'1fr 2fr',gap:'32px',alignItems:'start'}}>
            <div style={{background:'linear-gradient(135deg,#0c4a6e,#0369a1)',borderRadius:'16px',padding:'32px',color:'white'}}>
              <h3 style={{fontWeight:700,fontSize:'1.1rem',marginBottom:'24px'}}>What happens next?</h3>
              {[{num:1,title:'Availability Check',desc:'We confirm dates and seats within 24 hours'},{num:2,title:'Invoice Sent',desc:'Receive your detailed invoice and payment options'},{num:3,title:'Permit Booking',desc:'We secure your permits and reservations immediately'},{num:4,title:'Pre-Departure Pack',desc:'Complete trip guide delivered 2 weeks before travel'}].map(s=>(
                <div key={s.num} style={{display:'flex',gap:'14px',marginBottom:'22px',alignItems:'flex-start'}}>
                  <div style={{width:'32px',height:'32px',borderRadius:'50%',background:'rgba(255,255,255,0.2)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:'0.85rem',flexShrink:0}}>{s.num}</div>
                  <div><p style={{fontWeight:700,fontSize:'0.9rem',marginBottom:'3px',margin:'0 0 3px'}}>{s.title}</p><p style={{fontSize:'0.8rem',color:'rgba(255,255,255,0.75)',lineHeight:1.5,margin:0}}>{s.desc}</p></div>
                </div>
              ))}
              {tour.price&&<div style={{marginTop:'8px',padding:'16px',background:'rgba(255,255,255,0.12)',borderRadius:'10px',border:'1px solid rgba(255,255,255,0.2)'}}>
                <p style={{fontSize:'0.75rem',color:'rgba(255,255,255,0.7)',margin:'0 0 4px'}}>Starting from</p>
                <p style={{fontSize:'1.8rem',fontWeight:900,lineHeight:1,margin:'0 0 4px'}}>{tour.currency||'USD'} {Number(tour.price).toLocaleString()}</p>
                <p style={{fontSize:'0.78rem',color:'rgba(255,255,255,0.7)',margin:0}}>per person Â· {tour.durationDays||7} days</p>
              </div>}
            </div>
            {bookSubmitted?(
              <div style={{background:'white',borderRadius:'16px',padding:'48px',textAlign:'center',boxShadow:'0 4px 16px rgba(0,0,0,0.06)'}}>
                <div style={{width:'64px',height:'64px',borderRadius:'50%',background:'#dcfce7',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 20px'}}><CheckCircle size={32} style={{color:'#16a34a'}}/></div>
                <h3 style={{fontWeight:800,color:'#0f3556',fontSize:'1.4rem',marginBottom:'12px'}}>Enquiry Received!</h3>
                <p style={{color:'#64748b',lineHeight:1.7,marginBottom:'24px'}}>Thank you, <strong>{bookForm.fullName}</strong>! We'll confirm availability and send full details to <strong>{bookForm.email}</strong> within 24 hours.</p>
                <button onClick={()=>{setBookSubmitted(false);setStep(1)}} style={{padding:'12px 28px',borderRadius:'8px',background:'linear-gradient(135deg,#0ea5e9,#0284c7)',color:'white',border:'none',fontWeight:700,cursor:'pointer'}}>Submit Another Enquiry</button>
              </div>
            ):(
              <div style={{background:'white',borderRadius:'16px',padding:'32px',boxShadow:'0 4px 16px rgba(0,0,0,0.06)'}}>
                <div style={{marginBottom:'28px'}}>
                  <div style={{display:'flex',alignItems:'center',gap:'0',marginBottom:'12px'}}>
                    {STEPS.map((s,i)=>(
                      <React.Fragment key={i}>
                        <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'4px'}}>
                          <div style={{width:'32px',height:'32px',borderRadius:'50%',background:i+1<=step?'linear-gradient(135deg,#0ea5e9,#0284c7)':'#e2e8f0',color:i+1<=step?'white':'#94a3b8',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.8rem',fontWeight:700}}>{i+1<step?<Check size={14}/>:i+1}</div>
                          <span style={{fontSize:'0.65rem',color:i+1===step?'#0369a1':'#94a3b8',fontWeight:i+1===step?700:500,whiteSpace:'nowrap'}}>{s}</span>
                        </div>
                        {i<3&&<div style={{height:'2px',flex:1,background:i+1<step?'#0ea5e9':'#e2e8f0',margin:'0 4px',marginBottom:'18px'}}/>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                {step===1&&<div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'16px'}}>
                  {[{label:'Full Name *',key:'fullName',type:'text',placeholder:'e.g. Jean-Pierre Habimana',full:true},{label:'Email Address *',key:'email',type:'email',placeholder:'your@email.com'},{label:'WhatsApp Number',key:'whatsapp',type:'tel',placeholder:'+250 7xx xxx xxx'},{label:'Nationality *',key:'nationality',type:'text',placeholder:'e.g. British, American',full:true}].map(f=>(
                    <div key={f.key} style={{gridColumn:f.full?'1/-1':'auto'}}>
                      <label style={{display:'block',marginBottom:'6px',fontSize:'0.75rem',fontWeight:700,color:'#374151',textTransform:'uppercase',letterSpacing:'0.04em'}}>{f.label}</label>
                      <input type={f.type} value={bookForm[f.key]} onChange={e=>setBF(f.key,e.target.value)} placeholder={f.placeholder} style={{width:'100%',padding:'11px 14px',border:'1px solid #e2e8f0',borderRadius:'8px',fontSize:'0.9rem',outline:'none',boxSizing:'border-box',fontFamily:FONT}}/>
                    </div>
                  ))}
                </div>}
                {step===2&&<div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'16px'}}>
                  {[{label:'Preferred Travel Date',key:'travelDate',type:'date'},{label:'Alternative Date',key:'preferredDate',type:'date'},{label:'Number of Adults',key:'adults',type:'number',placeholder:'2'},{label:'Number of Children',key:'children',type:'number',placeholder:'0'}].map(f=>(
                    <div key={f.key}>
                      <label style={{display:'block',marginBottom:'6px',fontSize:'0.75rem',fontWeight:700,color:'#374151',textTransform:'uppercase',letterSpacing:'0.04em'}}>{f.label}</label>
                      <input type={f.type} value={bookForm[f.key]} onChange={e=>setBF(f.key,e.target.value)} placeholder={f.placeholder||''} style={{width:'100%',padding:'11px 14px',border:'1px solid #e2e8f0',borderRadius:'8px',fontSize:'0.9rem',outline:'none',boxSizing:'border-box',fontFamily:FONT}}/>
                    </div>
                  ))}
                </div>}
                {step===3&&<div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'16px'}}>
                  {[{label:'Dietary Requirements',key:'dietary',type:'text',placeholder:'e.g. Vegetarian, Halal'},{label:'Medical Conditions',key:'medical',type:'text',placeholder:'Any relevant conditions'},{label:'Emergency Contact Name',key:'emergencyName',type:'text',placeholder:'Full name'},{label:'Emergency Contact Phone',key:'emergencyPhone',type:'tel',placeholder:'+1 xxx xxx xxxx'}].map(f=>(
                    <div key={f.key}>
                      <label style={{display:'block',marginBottom:'6px',fontSize:'0.75rem',fontWeight:700,color:'#374151',textTransform:'uppercase',letterSpacing:'0.04em'}}>{f.label}</label>
                      <input type={f.type} value={bookForm[f.key]} onChange={e=>setBF(f.key,e.target.value)} placeholder={f.placeholder} style={{width:'100%',padding:'11px 14px',border:'1px solid #e2e8f0',borderRadius:'8px',fontSize:'0.9rem',outline:'none',boxSizing:'border-box',fontFamily:FONT}}/>
                    </div>
                  ))}
                </div>}
                {step===4&&<div style={{display:'grid',gap:'16px'}}>
                  <div style={{background:'#f8fafc',borderRadius:'10px',padding:'16px',fontSize:'0.85rem',color:'#374151',lineHeight:1.9}}>
                    <strong>Review your details:</strong><br/>
                    Name: {bookForm.fullName||'â€”'} Â· Email: {bookForm.email||'â€”'} Â· WhatsApp: {bookForm.whatsapp||'â€”'}<br/>
                    Nationality: {bookForm.nationality||'â€”'} Â· Adults: {bookForm.adults} Â· Children: {bookForm.children}<br/>
                    Travel Date: {bookForm.travelDate||'â€”'} Â· Alt. Date: {bookForm.preferredDate||'â€”'}
                  </div>
                  {[{label:'Special Requests',key:'specialRequests',placeholder:'Any special requests or questions...'},{label:'How did you hear about us?',key:'hearAbout',placeholder:'e.g. Google, Instagram, Friend...'}].map(f=>(
                    <div key={f.key}>
                      <label style={{display:'block',marginBottom:'6px',fontSize:'0.75rem',fontWeight:700,color:'#374151',textTransform:'uppercase',letterSpacing:'0.04em'}}>{f.label}</label>
                      <textarea value={bookForm[f.key]} onChange={e=>setBF(f.key,e.target.value)} placeholder={f.placeholder} rows={2} style={{width:'100%',padding:'11px 14px',border:'1px solid #e2e8f0',borderRadius:'8px',fontSize:'0.9rem',outline:'none',boxSizing:'border-box',resize:'vertical',fontFamily:FONT}}/>
                    </div>
                  ))}
                </div>}
                <div style={{display:'flex',justifyContent:'space-between',marginTop:'28px'}}>
                  {step>1?<button onClick={()=>setStep(s=>s-1)} style={{padding:'12px 24px',borderRadius:'8px',background:'white',color:'#64748b',border:'2px solid #e2e8f0',fontWeight:600,cursor:'pointer',fontFamily:FONT}}>â† Previous</button>:<div/>}
                  {step<4?<button onClick={()=>setStep(s=>s+1)} style={{padding:'12px 28px',borderRadius:'8px',background:'linear-gradient(135deg,#0ea5e9,#0284c7)',color:'white',border:'none',fontWeight:700,cursor:'pointer',fontFamily:FONT,boxShadow:'0 4px 12px rgba(14,165,233,0.3)'}}>Next Step â†’</button>
                  :<button onClick={()=>{if(!bookForm.fullName||!bookForm.email){alert('Please fill in your name and email.');return} setBookSubmitted(true)}} style={{padding:'12px 28px',borderRadius:'8px',background:'linear-gradient(135deg,#10b981,#059669)',color:'white',border:'none',fontWeight:700,cursor:'pointer',fontFamily:FONT,boxShadow:'0 4px 12px rgba(16,185,129,0.3)'}}>Submit Enquiry âœ“</button>}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* â”€â”€ 8. REVIEWS â”€â”€ */}
      {reviewList.length>0&&(
        <div style={{background:'white',padding:'80px 0'}}>
          <div style={{maxWidth:'1200px',margin:'0 auto',padding:'0 20px'}}>
            <SH title="What Our Travellers Say" subtitle="Real experiences from people who've made memories that last a lifetime." />
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'24px'}}>
              {reviewList.slice(0,3).map((r,i)=>{const rating=typeof r?.rating==='number'?r.rating:5; return (
                <div key={i} style={{background:'white',borderRadius:'16px',border:'1px solid #e2e8f0',padding:'28px',boxShadow:'0 4px 12px rgba(0,0,0,0.06)',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
                  <div>
                    <div style={{display:'flex',gap:'3px',marginBottom:'16px'}}>{[...Array(5)].map((_,si)=><Star key={si} size={16} style={{fill:si<rating?'#f59e0b':'#e2e8f0',color:si<rating?'#f59e0b':'#e2e8f0'}}/>)}</div>
                    {r?.quote&&<p style={{fontSize:'0.95rem',color:'#334155',lineHeight:1.75,fontStyle:'italic',marginBottom:'20px'}}>"{r.quote}"</p>}
                  </div>
                  <div style={{display:'flex',alignItems:'center',gap:'12px',paddingTop:'16px',borderTop:'1px solid #f1f5f9'}}>
                    <div style={{width:'40px',height:'40px',borderRadius:'50%',background:'linear-gradient(135deg,#0ea5e9,#0369a1)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'0.9rem',fontWeight:700,color:'white',flexShrink:0}}>{(r?.author||'T').charAt(0).toUpperCase()}</div>
                    <div><p style={{fontWeight:700,color:'#0f3556',fontSize:'0.9rem',margin:'0 0 2px'}}>â€” {r?.author||'Traveller'}</p>{r?.role&&<p style={{fontSize:'0.78rem',color:'#94a3b8',margin:0}}>{r.role}</p>}</div>
                  </div>
                </div>
              )})}
            </div>
          </div>
        </div>
      )}

      {/* â”€â”€ 10. CTA â”€â”€ */}
      <div style={{background:'linear-gradient(135deg,#0c4a6e 0%,#0369a1 50%,#0ea5e9 100%)',padding:'80px 0',textAlign:'center'}}>
        <div style={{maxWidth:'700px',margin:'0 auto',padding:'0 20px'}}>
          <h2 style={{fontSize:'clamp(1.8rem,4vw,2.8rem)',fontWeight:800,color:'white',marginBottom:'16px',letterSpacing:'-0.02em'}}>
            Ready to secure your {tour.destination||'dream'} journey?
          </h2>
          <p style={{color:'rgba(255,255,255,0.82)',fontSize:'1.05rem',lineHeight:1.75,marginBottom:'32px'}}>
            {tour.depositPercent?`Secure your spot with just ${tour.depositPercent}% deposit.`:'Spaces are limited.'} Our team guides you from booking to departure and back home safely.
          </p>
          <div style={{display:'flex',gap:'14px',justifyContent:'center',flexWrap:'wrap'}}>
            <button onClick={handleBookNow} style={{padding:'15px 36px',borderRadius:'8px',background:'white',color:'#0369a1',border:'none',fontWeight:700,cursor:'pointer',fontSize:'1rem',boxShadow:'0 4px 20px rgba(0,0,0,0.2)',transition:'transform 0.3s ease'}} onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseLeave={e=>e.currentTarget.style.transform='translateY(0)'}>Book Now</button>
            <button onClick={()=>scrollTo('booking-section')} style={{padding:'15px 36px',borderRadius:'8px',background:'rgba(255,255,255,0.12)',color:'white',border:'2px solid rgba(255,255,255,0.4)',fontWeight:700,cursor:'pointer',fontSize:'1rem',backdropFilter:'blur(8px)',transition:'background 0.3s ease'}} onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.22)'} onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.12)'}>Request Private Departure</button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default TourDetail
