import React, { useState } from 'react'
import { useFeaturedStoreProducts, useStoreProductsOnSale } from '../hooks/useConvex'
import { ShoppingCart, Star, Search } from 'lucide-react'

const Shop = () => {
  const featuredProducts = useFeaturedStoreProducts() ?? []
  const saleProducts = useStoreProductsOnSale() ?? []
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTab, setSelectedTab] = useState('featured') // featured or sale

  const products = selectedTab === 'featured' ? featuredProducts : saleProducts
  const filteredProducts = products.filter(product =>
    (product.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (product.description || '').toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddToCart = (product) => {
    // TODO: Implement cart functionality
    console.log('Added to cart:', product)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      {/* HERO SECTION */}
      <section
        className="py-20 px-6 bg-gradient-to-r from-sky-600 to-sky-800 text-white"
        style={{
          height: '300px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-black mb-4">Shop Travel Essentials</h1>
          <p className="text-lg opacity-90">Curated products for every adventure</p>
        </div>
      </section>

      {/* SEARCH & FILTER */}
      <section className="py-8 px-6 border-b">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-6">
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 pl-10 border rounded-lg"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedTab('featured')}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  selectedTab === 'featured'
                    ? 'bg-sky-600 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                Featured
              </button>
              <button
                onClick={() => setSelectedTab('sale')}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  selectedTab === 'sale'
                    ? 'bg-sky-600 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                On Sale
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS GRID */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden group"
                >
                  {/* Product Image Placeholder */}
                  <div className="w-full h-48 bg-gradient-to-br from-sky-100 to-sky-50 flex items-center justify-center overflow-hidden">
                    <div className="text-4xl opacity-30">{product.name?.charAt(0) || '📦'}</div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-1 line-clamp-2">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

                    {/* Price */}
                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-xl font-black text-sky-600">${product.price?.toFixed(2) || '0.00'}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">${product.originalPrice?.toFixed(2)}</span>
                      )}
                    </div>

                    {/* Discount Badge */}
                    {product.discountPercentage > 0 && (
                      <div className="mb-3 inline-block px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded">
                        Save {product.discountPercentage}%
                      </div>
                    )}

                    {/* Stock Status */}
                    <div className="mb-3">
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded ${
                          product.stockStatus === 'in_stock'
                            ? 'bg-green-100 text-green-700'
                            : product.stockStatus === 'low_stock'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {product.stockStatus === 'in_stock'
                          ? 'In Stock'
                          : product.stockStatus === 'low_stock'
                          ? 'Low Stock'
                          : 'Out of Stock'}
                      </span>
                    </div>

                    {/* Rating */}
                    {product.rating > 0 && (
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4"
                            fill={i < Math.round(product.rating) ? '#fbbf24' : '#e5e7eb'}
                            stroke={i < Math.round(product.rating) ? '#fbbf24' : '#e5e7eb'}
                          />
                        ))}
                        <span className="text-xs text-gray-600">({product.reviewCount} reviews)</span>
                      </div>
                    )}

                    {/* Add to Cart Button */}
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stockStatus === 'out_of_stock'}
                      className={`w-full py-2 rounded-lg font-semibold flex items-center justify-center gap-2 transition ${
                        product.stockStatus === 'out_of_stock'
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-sky-600 text-white hover:bg-sky-700'
                      }`}
                    >
                      <ShoppingCart className="w-4 h-4" />
                      {product.stockStatus === 'out_of_stock' ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No products found. Try a different search!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Shop
