import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send, Facebook, Linkedin, Instagram } from 'lucide-react'
import { useCreateContactMessage } from '../hooks/useConvex'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const createContactMessage = useCreateContactMessage()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    try {
      await createContactMessage({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message
      })
      setSubmitted(true)
      // Reset form
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => {
        setSubmitted(false)
      }, 5000)
    } catch (err) {
      setError('Failed to send message. Please try again.')
      console.error('Error submitting contact form:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      {/* HERO SECTION */}
      <section
        className="text-white text-center"
        style={{
          paddingTop: 'calc(7rem + 48px)',
          paddingBottom: '80px',
          paddingLeft: '24px',
          paddingRight: '24px',
          background: 'linear-gradient(135deg, #0c4a6e 0%, #0369a1 60%, #0ea5e9 100%)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="absolute inset-0 opacity-60">
          <img src="/images/Get in Touch.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <h1 className="text-5xl font-black mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>Get in Touch</h1>
          <p className="text-xl max-w-3xl mx-auto font-semibold text-sky-100" style={{ fontFamily: 'Inter, sans-serif' }}>
            Contact Forever Young Tours for inquiries, bookings, custom tours, and travel support. We're here to help plan your perfect journey.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* CONTACT FORM */}
            <div className="lg:col-span-2">
              <div className="card">
                <h2 className="text-3xl font-black text-gray-900 mb-10" style={{ fontFamily: 'Inter, sans-serif' }}>Send Us a Message</h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-green-100 border-l-4 border-green-600 text-green-700 rounded">
                    <p className="font-bold">Message sent successfully!</p>
                    <p className="text-sm">We'll get back to you shortly.</p>
                  </div>
                )}

                {error && (
                  <div className="mb-6 p-4 bg-red-100 border-l-4 border-red-600 text-red-700 rounded">
                    <p className="font-bold">Error</p>
                    <p className="text-sm">{error}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-500 transition font-medium"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-500 transition font-medium"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Tour inquiry, Booking question, etc."
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-500 transition font-medium"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your travel plans, questions, or special requests..."
                      rows="5"
                      className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-sky-500 transition font-medium resize-none"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
                    style={{
                      background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                      boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
                    }}
                  >
                    <Send className="w-5 h-5" />
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>

            {/* CONTACT INFO */}
            <div className="space-y-8">
              {/* EMAIL */}
              <div className="card hover:shadow-2xl transition-all duration-300">
                <div className="flex gap-4">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-sky-100 to-blue-100 flex-shrink-0">
                    <Mail className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Email</h4>
                    <a href="mailto:info@iforeveryoungtours.com" className="text-gray-600 text-sm font-semibold hover:text-sky-600 transition">
                      info@iforeveryoungtours.com
                    </a>
                  </div>
                </div>
              </div>

              {/* PHONE */}
              <div className="card hover:shadow-2xl transition-all duration-300">
                <div className="flex gap-4">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-sky-100 to-blue-100 flex-shrink-0">
                    <Phone className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Phone</h4>
                    <a href="tel:+16787017785" className="text-gray-600 text-sm font-semibold hover:text-sky-600 transition">
                      +1 (678) 701-7785
                    </a>
                  </div>
                </div>
              </div>

              {/* ADDRESS */}
              <div className="card hover:shadow-2xl transition-all duration-300">
                <div className="flex gap-4">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-sky-100 to-blue-100 flex-shrink-0">
                    <MapPin className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Address</h4>
                    <p className="text-gray-600 text-sm font-semibold">
                      123 Travel Street,<br />Adventure City, AC 12345
                    </p>
                  </div>
                </div>
              </div>

              {/* SOCIAL MEDIA */}
              <div className="card">
                <h4 className="font-black text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Follow Us</h4>
                <div className="flex gap-3">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 hover:from-blue-200 hover:to-blue-100 transition-all hover:shadow-md"
                  >
                    <Facebook className="w-5 h-5 text-blue-600" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-gradient-to-br from-blue-100 to-blue-50 hover:from-blue-200 hover:to-blue-100 transition-all hover:shadow-md"
                  >
                    <Linkedin className="w-5 h-5 text-blue-600" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-gradient-to-br from-pink-100 to-pink-50 hover:from-pink-200 hover:to-pink-100 transition-all hover:shadow-md"
                  >
                    <Instagram className="w-5 h-5 text-pink-600" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section
        className="py-20 px-6"
        style={{
          background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1) 0%, rgba(3, 105, 161, 0.08) 100%)'
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
            Ready to Explore?
          </h2>
          <p className="text-lg text-gray-700 mb-8 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Browse our amazing tours or start planning your custom journey today.
          </p>
          <a
            href="/tours/all"
            className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-black text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
              boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
            }}
          >
            Explore Tours
            <Send className="w-5 h-5" />
          </a>
        </div>
      </section>
    </div>
  )
}

export default Contact
