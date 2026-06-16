import React, { useState } from 'react'
import { HiUsers, HiChartBar, HiInformationCircle, HiCurrencyDollar, HiOfficeBuilding, HiArrowRight, HiExternalLink, HiShieldCheck as HiShieldCheckHi, HiGlobeAlt, HiLightningBolt } from 'react-icons/hi'
import { HiUser, HiCheckCircle, HiArrowTrendingUp, HiLightBulb, HiShieldCheck } from 'react-icons/hi2'
import OpportunityForm from '../../components/OpportunityForm'

const FONT = "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

const BusinessOpportunities = () => {
  const [activeTab, setActiveTab] = useState(0)

  const aalBenefits = [
    { icon: HiCheckCircle, title: 'Competitive Commissions', desc: 'Earn 15-25% commissions on direct bookings, 5-10% on referrals' },
    { icon: HiArrowTrendingUp, title: 'Passive Income', desc: 'Build recurring revenue streams through membership referrals' },
    { icon: HiLightBulb, title: 'Marketing Support', desc: 'Access promotional materials, training, and campaign support' },
    { icon: HiShieldCheck, title: 'Partner Protection', desc: 'Transparent commission structure with quarterly payouts' }
  ]

  const incomePathways = [
    { 
      level: 'Advisor', 
      icon: HiUser,
      earnings: '$500 - $2,000/mo',
      description: 'Entry-level partner earning base commissions',
      features: ['Base commissions', 'Training access', 'Marketing materials', '1:1 support']
    },
    { 
      level: 'Senior', 
      icon: HiUsers,
      earnings: '$2,000 - $10,000/mo',
      description: 'Mid-tier with higher commissions and team bonuses',
      features: ['Higher commissions', 'Team bonuses', 'Co-branding', 'Event invites']
    },
    { 
      level: 'Executive', 
      icon: HiOfficeBuilding,
      earnings: '$10,000+/mo',
      description: 'Top-tier with premium benefits and strategic partnerships',
      features: ['Premium rates', 'Revenue sharing', 'Strategic input', 'Board access']
    }
  ]

  const ecosystemPartners = [
    {
      name: 'AUREON9',
      url: 'https://www.aureon9.com/',
      Icon: HiShieldCheckHi,
      description: 'A governed platform for participant classification, identity verification, tier progression, AUREX rewards, and controlled opportunity access — powered by ODIEBOARD.',
      benefits: ['Identity verification', 'Tier progression', 'AUREX rewards', 'Opportunity control'],
      color: '#0ea5e9'
    },
    {
      name: 'The Unwilling Affiliate',
      url: 'https://imylonwason.com/',
      Icon: HiLightningBolt,
      description: 'The opportunity to build businesses, partnerships, and wealth within the ODIECLOUD²π ecosystem.',
      benefits: ['Business building', 'Partnership network', 'Wealth creation', 'Ecosystem access'],
      color: '#06b6d4'
    },
    {
      name: 'ODIECLOUD²π',
      url: 'https://odiecloud.com/',
      Icon: HiGlobeAlt,
      description: 'A governance-engineered digital and commercial infrastructure designed to connect businesses, entrepreneurs, investors, and innovators across Africa and the global diaspora into one structured marketplace.',
      benefits: ['Global infrastructure', 'Business connection', 'Innovation hub', 'Diaspora network'],
      color: '#0369a1'
    }
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#ffffff', fontFamily: FONT }}>
      {/* HERO SECTION */}
      <section
        className="text-white text-center animate-fade-in"
        style={{
          paddingTop: 'calc(7rem + 48px)',
          paddingBottom: '80px',
          paddingLeft: '24px',
          paddingRight: '24px',
          backgroundImage: 'url(/images/Business%20Opportunities.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(12, 74, 110, 0.4), rgba(12, 74, 110, 0.7))' }}></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: FONT }}>Business Opportunities</h1>
          <p className="text-xl max-w-2xl mx-auto font-semibold text-sky-100" style={{ fontFamily: FONT }}>
            Join as an AAL Channel Partner and build a thriving business with Forever Young Tours
          </p>
          <button
            style={{
              marginTop: '32px',
              padding: '14px 32px',
              background: 'white',
              color: '#0369a1',
              border: 'none',
              borderRadius: '9999px',
              fontSize: '1rem',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 28px rgba(0,0,0,0.2)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)' }}
          >
            <span>Start Your Journey</span>
            <HiArrowRight style={{ width: '20px', height: '20px', color: '#0369a1' }} />
          </button>
        </div>
      </section>

      {/* ABOUT AAL SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: '#f8fafc' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>
              About AAL (An Affiliate Life)
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#587089', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
              Our comprehensive partner program designed to empower entrepreneurs and travel enthusiasts to build sustainable, scalable income
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px'
          }}>
            {aalBenefits.map((benefit, idx) => {
              const Icon = benefit.icon
              return (
                <div key={idx} style={{
                  background: 'white',
                  padding: '28px',
                  borderRadius: '12px',
                  border: '1px solid rgba(14,165,233,0.15)',
                  boxShadow: '0 2px 12px rgba(14,165,233,0.08)',
                  transition: 'transform 0.3s, box-shadow 0.3s'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(14,165,233,0.15)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(14,165,233,0.08)' }}
                >
                  <Icon style={{ width: '40px', height: '40px', color: '#0ea5e9', marginBottom: '16px' }} />
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0c1f32', marginBottom: '10px' }}>
                    {benefit.title}
                  </h3>
                  <p style={{ color: '#587089', lineHeight: 1.6, fontSize: '0.95rem' }}>
                    {benefit.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* INCOME PATHWAYS SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: '#ffffff' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>
              Income Pathways
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#587089', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
              Three tiers of partnership with increasing earning potential and benefits
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '28px'
          }}>
            {incomePathways.map((pathway, idx) => {
              const Icon = pathway.icon
              return (
                <div key={idx} style={{
                  background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(3,105,161,0.04) 100%)',
                  padding: '32px',
                  borderRadius: '12px',
                  border: '2px solid rgba(14,165,233,0.2)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
                onMouseEnter={e => { 
                  e.currentTarget.style.transform = 'translateY(-8px)'; 
                  e.currentTarget.style.boxShadow = '0 16px 32px rgba(14,165,233,0.2)';
                  e.currentTarget.style.borderColor = '#0ea5e9';
                }}
                onMouseLeave={e => { 
                  e.currentTarget.style.transform = 'translateY(0)'; 
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'rgba(14,165,233,0.2)';
                }}
                >
                  <Icon style={{ width: '44px', height: '44px', color: '#0369a1', marginBottom: '16px' }} />
                  <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0c1f32', marginBottom: '4px' }}>
                    {pathway.level}
                  </h3>
                  <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0ea5e9', marginBottom: '12px' }}>
                    {pathway.earnings}
                  </div>
                  <p style={{ color: '#587089', lineHeight: 1.6, fontSize: '0.95rem', marginBottom: '20px' }}>
                    {pathway.description}
                  </p>
                  <div style={{ paddingTop: '16px', borderTop: '1px solid rgba(14,165,233,0.2)' }}>
                    {pathway.features.map((feature, fidx) => (
                      <div key={fidx} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: fidx < pathway.features.length - 1 ? '10px' : 0, fontSize: '0.9rem', color: '#0c1f32', fontWeight: 600 }}>
                        <HiCheckCircle style={{ width: '16px', height: '16px', color: '#0ea5e9', flexShrink: 0 }} />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ECOSYSTEM PARTNERS SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.08) 0%, rgba(3,105,161,0.05) 100%)' }}>
        <div className="max-w-5xl mx-auto">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>
              Connected Ecosystem Partners
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#587089', maxWidth: '700px', margin: '0 auto', lineHeight: 1.7 }}>
              Access powerful platforms and networks that amplify your reach and earning potential across the ODIECLOUD ecosystem
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px'
          }}>
            {ecosystemPartners.map((partner, idx) => (
              <div key={idx} style={{
                background: 'white',
                padding: '32px',
                borderRadius: '12px',
                border: `2px solid ${partner.color}20`,
                boxShadow: '0 4px 16px rgba(14,165,233,0.08)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                overflow: 'hidden',
                position: 'relative'
              }}
              onMouseEnter={e => { 
                e.currentTarget.style.transform = 'translateY(-8px)'; 
                e.currentTarget.style.boxShadow = `0 16px 32px ${partner.color}30`;
                e.currentTarget.style.borderColor = partner.color;
              }}
              onMouseLeave={e => { 
                e.currentTarget.style.transform = 'translateY(0)'; 
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(14,165,233,0.08)';
                e.currentTarget.style.borderColor = `${partner.color}20`;
              }}
              >
                <partner.Icon style={{ width: '40px', height: '40px', color: partner.color, marginBottom: '12px' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0c1f32', marginBottom: '12px' }}>
                  {partner.name}
                </h3>
                <p style={{ color: '#587089', lineHeight: 1.7, marginBottom: '20px', fontSize: '0.95rem' }}>
                  {partner.description}
                </p>
                <div style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: `1px solid ${partner.color}20` }}>
                  {partner.benefits.map((benefit, bidx) => (
                    <div key={bidx} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: bidx < partner.benefits.length - 1 ? '8px' : 0, fontSize: '0.9rem', color: '#0c1f32', fontWeight: 600 }}>
                      <span style={{ width: '6px', height: '6px', background: partner.color, borderRadius: '50%' }}></span>
                      {benefit}
                    </div>
                  ))}
                </div>
                <a href={partner.url} target="_blank" rel="noopener noreferrer" style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: partner.color,
                  textDecoration: 'none',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={e => { e.currentTarget.style.gap = '12px' }}
                onMouseLeave={e => { e.currentTarget.style.gap = '8px' }}
                >
                  Visit Platform <HiExternalLink size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUCCESS METRICS SECTION */}
      <section className="py-20 px-4 animate-fade-in-up" style={{ background: '#ffffff' }}>
        <div className="max-w-4xl mx-auto">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#0c1f32', marginBottom: '16px' }}>
              Why Partners Choose Us
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '24px'
          }}>
            {[
              { value: '5,000+', label: 'Active Partners' },
              { value: '40%', label: 'Avg Growth/Year' },
              { value: '$2.5M+', label: 'Partner Commissions Paid' },
              { value: '98%', label: 'Satisfaction Rate' }
            ].map((metric, idx) => (
              <div key={idx} style={{
                textAlign: 'center',
                padding: '28px',
                background: 'linear-gradient(135deg, rgba(14,165,233,0.1) 0%, rgba(3,105,161,0.08) 100%)',
                borderRadius: '12px',
                border: '1px solid rgba(14,165,233,0.2)'
              }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0ea5e9', marginBottom: '8px' }}>
                  {metric.value}
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0c1f32' }}>
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT INFO SECTION */}
      <section style={{ padding: '60px 24px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#0c1f32', marginBottom: '10px', fontFamily: "'Inter', system-ui, sans-serif" }}>Get in Touch</h2>
          <p style={{ fontSize: '1rem', color: '#587089', marginBottom: '40px', fontFamily: "'Inter', system-ui, sans-serif" }}>
            Have questions about business opportunities? Reach out to us directly.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginTop: '32px' }}>
            <div style={{ padding: '24px', background: 'white', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
              <div style={{ marginBottom: '12px', fontSize: '0.9rem', fontWeight: 700, color: '#0369a1', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: "'Inter', system-ui, sans-serif" }}>Email</div>
              <a href="mailto:info@iforeveryoungtours.com" style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', textDecoration: 'none', fontFamily: "'Inter', system-ui, sans-serif" }}>
                info@iforeveryoungtours.com
              </a>
            </div>
            <div style={{ padding: '24px', background: 'white', borderRadius: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb' }}>
              <div style={{ marginBottom: '12px', fontSize: '0.9rem', fontWeight: 700, color: '#0369a1', textTransform: 'uppercase', letterSpacing: '0.05em', fontFamily: "'Inter', system-ui, sans-serif" }}>Phone</div>
              <a href="tel:+16787017785" style={{ fontSize: '1rem', fontWeight: 700, color: '#0c1f32', textDecoration: 'none', fontFamily: "'Inter', system-ui, sans-serif" }}>
                +1 (678) 701-7785
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <OpportunityForm type="Business Opportunities" title="Start Your Business Journey" />
    </div>
  )
}

export default BusinessOpportunities
