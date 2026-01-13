'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import axios from '@/lib/axios'
import { FaArrowRight, FaFileAlt } from 'react-icons/fa'

interface Product {
  id: string
  name: string
  nameEn: string
  slug: string
  category: string
  description: string
  features: string[]
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = [
    { value: 'all', label: 'ทั้งหมด' },
    { value: 'TRADE_FINANCE', label: 'สินเชื่อการค้าระหว่างประเทศ' },
    { value: 'PROJECT_FINANCE', label: 'สินเชื่อโครงการ' },
    { value: 'SME_PROGRAM', label: 'โปรแกรมสำหรับ SME' },
    { value: 'INSURANCE', label: 'การประกันและค้ำประกัน' },
  ]

  useEffect(() => {
    fetchProducts()
  }, [selectedCategory])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const params = selectedCategory !== 'all' ? { category: selectedCategory } : {}
      const { data } = await axios.get('/products', { params })
      setProducts(data.products || [])
    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">ผลิตภัณฑ์และบริการ</h1>
          <p className="text-xl max-w-3xl">
            เลือกผลิตภัณฑ์ทางการเงินที่เหมาะสมกับธุรกิจของคุณ เพื่อการขยายตลาดสู่ต่างประเทศ
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white shadow-sm sticky top-[140px] z-10">
        <div className="container-custom">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === cat.value
                    ? 'bg-primary-blue text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container-custom">
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
                  <div className="h-6 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-bold text-primary-blue">{product.name}</h3>
                      <FaFileAlt className="text-primary-blue text-2xl" />
                    </div>
                    <p className="text-gray-600 mb-4 line-clamp-3">{product.description}</p>
                    {product.features && product.features.length > 0 && (
                      <ul className="mb-4 space-y-1">
                        {product.features.slice(0, 3).map((feature, idx) => (
                          <li key={idx} className="text-sm text-gray-600">• {feature}</li>
                        ))}
                      </ul>
                    )}
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-2 text-primary-blue font-medium hover:underline"
                    >
                      ดูรายละเอียด
                      <FaArrowRight />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">ไม่พบผลิตภัณฑ์ในหมวดหมู่นี้</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-blue text-white py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">พร้อมเริ่มต้นแล้วหรือยัง?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            ติดต่อเราวันนี้เพื่อขอคำปรึกษาและหาผลิตภัณฑ์ที่เหมาะสมกับธุรกิจของคุณ
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/contact" className="btn-primary bg-white text-primary-blue hover:bg-gray-100">
              ติดต่อเรา
            </Link>
            <Link href="/login" className="btn-primary bg-transparent border-2 border-white hover:bg-white hover:text-primary-blue">
              สมัครสมาชิก
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
