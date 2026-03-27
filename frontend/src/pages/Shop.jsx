import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Package, Truck, RotateCcw, Star, ArrowRight } from 'lucide-react'

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState(null)

  const categories = [
    {
      id: 1,
      name: 'Travel Accessories',
      desc: 'TSA-approved locks, passport holders, travel pillows, and organization essentials for seamless journeys.',
      icon: Package,
      color: 'from-sky-400 to-sky-600',
      img: 'adventure tours.jpg'
    },
    {
      id: 2,
      name: 'Luggage & Bags',
      desc: 'Durable suitcases, backpacks, and carry-ons designed to withstand international travel demands.',
      icon: ShoppingBag,
      color: 'from-cyan-400 to-cyan-600',
      img: 'agro tours.jpg'
    },
    {
      id: 3,
      name: 'Travel Apparel',
      desc: 'Comfortable, versatile clothing for any climate and occasion—lightweight, wrinkle-resistant fabrics.',
      icon: ShoppingBag,
      color: 'from-blue-400 to-blue-600',
      img: 'city break.jpg'
    },
    {
      id: 4,
      name: 'Travel Tech',
      desc: 'Portable chargers, travel adapters, noise-cancelling headphones, and digital travel essentials.',
      icon: Package,
      color: 'from-sky-400 to-sky-600',
      img: 'city break 1.jpg'
    },
    {
      id: 5,
      name: 'Business Travel Kits',
      desc: 'Professional accessories for business travelers—laptop sleeves, organizers, and executive accessories.',
      icon: ShoppingBag,
      color: 'from-cyan-400 to-cyan-600',
      img: 'Cultural Exchanges.jpg'
    },
    {
      id: 6,
      name: 'Adventure Gear',
      desc: 'Outdoor essentials for explorers—hiking boots, rain jackets, camping gear, and sport equipment.',
      icon: Package,
      color: 'from-blue-400 to-blue-600',
      img: 'Conferences & Expos.jpg'
    }
  ]

  const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over $100' },
    { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
    { icon: Star, title: 'Quality Guaranteed', desc: 'Premium travel products' },
    { icon: ShoppingBag, title: 'Expert Curated', desc: 'Chosen by travel pros' }
  ]

  return (
    <div>
      {/* HERO SECTION */}
      <section style={{
        padding: '60px 20px',
        background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(14, 165, 233, 0.08) 100%)'
      }}>
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Forever Young <span className="text-sky-600">Shop</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Products designed for global travelers and professionals. Premium gear, tested and trusted for every adventure.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center flex-wrap">
            <button
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-white font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                boxShadow: '0 4px 20px rgba(14, 165, 233, 0.3)'
              }}
            >
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all border-2 border-sky-600 text-sky-600 hover:bg-sky-50"
            >
              Bulk Orders
            </Link>
          </div>
        </div>
      </section>

      {/* WHY SHOP WITH US */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Why Shop With Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div
                  key={idx}
                  className="rounded-3xl border p-8 text-center transition-all hover:shadow-xl hover:-translate-y-2"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
                    border: '2px solid rgba(14, 165, 233, 0.15)',
                    boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
                  }}
                >
                  <Icon className="w-16 h-16 text-sky-600 mx-auto mb-4" />
                  <h3 className="text-xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {feature.title}
                  </h3>
                  <p className="text-gray-700 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {feature.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SHOP CATEGORIES */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Shop by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <div
                  key={category.id}
                  className="rounded-3xl border overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-3 cursor-pointer group"
                  style={{
                    border: '2px solid rgba(14, 165, 233, 0.15)',
                    boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)',
                    background: 'white'
                  }}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {/* Image Header */}
                  <div
                    style={{ height: '160px', overflow: 'hidden', position: 'relative' }}
                    className="group-hover:brightness-110 transition-all duration-300"
                  >
                    <img
                      src={`/images/${category.img}`}
                      alt={category.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease'
                      }}
                      className="group-hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="p-3 rounded-full"
                        style={{
                          background: `linear-gradient(135deg, ${category.color.split(' to ')[0]} 0%, ${category.color.split(' to ')[1]} 100%)`
                        }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-black text-gray-900" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {category.name}
                      </h3>
                    </div>
                    <p className="text-gray-700 font-medium mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {category.desc}
                    </p>
                    <button
                      className="inline-flex items-center gap-2 py-3 px-6 rounded-full font-bold transition-all"
                      style={{
                        background: `linear-gradient(135deg, ${category.color.split(' to ')[0]} 0%, ${category.color.split(' to ')[1]} 100%)`,
                        color: 'white',
                        boxShadow: '0 4px 15px rgba(14, 165, 233, 0.2)'
                      }}
                    >
                      Shop {category.name.split(' ')[0]}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #cffafe 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
            Featured Products
          </h2>
          <p className="text-center text-gray-700 mb-16 max-w-3xl mx-auto text-lg font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Handpicked bestsellers trusted by adventurers, business travelers, and explorers worldwide.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Sample Product Card */}
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="rounded-3xl border overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-3"
                style={{
                  border: '2px solid rgba(14, 165, 233, 0.15)',
                  boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)',
                  background: 'white'
                }}
              >
                <div
                  style={{
                    height: '200px',
                    background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <ShoppingBag className="w-24 h-24 text-white opacity-30" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-gray-600 font-bold">(245)</span>
                  </div>
                  <h3 className="text-xl font-black text-gray-900 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Premium Travel Accessory
                  </h3>
                  <p className="text-gray-700 font-medium mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Essential gear for every adventurer. Durable, lightweight, and stylish.
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-black text-sky-600">$59.99</span>
                      <span className="text-sm text-gray-600 line-through ml-2">$79.99</span>
                    </div>
                    <button
                      className="py-2 px-4 rounded-full text-white font-bold transition-all hover:shadow-lg"
                      style={{
                        background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)'
                      }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-20 px-6" style={{ background: 'linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div
            className="rounded-3xl border p-12 text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240, 249, 255, 0.9) 100%)',
              border: '2px solid rgba(14, 165, 233, 0.15)',
              boxShadow: '0 10px 40px rgba(14, 165, 233, 0.08)'
            }}
          >
            <h2 className="text-4xl font-black text-gray-900 mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Trusted by Travelers Worldwide
            </h2>
            <p className="text-xl text-gray-700 mb-8 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
              Join 50,000+ adventurers, business professionals, and travel enthusiasts who rely on Forever Young for their travel essentials.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="text-4xl font-black text-sky-600">50K+</div>
                <p className="text-gray-700 font-semibold">Happy Customers</p>
              </div>
              <div>
                <div className="text-4xl font-black text-sky-600">30+</div>
                <p className="text-gray-700 font-semibold">Product Categories</p>
              </div>
              <div>
                <div className="text-4xl font-black text-sky-600">4.8★</div>
                <p className="text-gray-700 font-semibold">Average Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-6" style={{
        background: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)'
      }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-black text-white mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
            Start Your Shopping Journey
          </h2>
          <p className="text-xl text-white mb-12 opacity-95 font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
            Everything you need for unforgettable travel experiences. Shop premium products with expert guidance.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center flex-wrap">
            <button
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full text-sky-600 font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 bg-white"
              style={{
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
              }}
            >
              Browse All Products
              <ArrowRight className="w-5 h-5" />
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 py-4 px-8 rounded-full font-bold text-lg transition-all hover:shadow-lg hover:-translate-y-0.5 border-2 border-white text-white bg-transparent hover:bg-white hover:bg-opacity-10"
            >
              Corporate Orders
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Shop
