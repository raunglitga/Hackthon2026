'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import api from '@/lib/axios'
import { FaArrowRight } from 'react-icons/fa'

interface Product {
  id: string
  name: string
  slug: string
  description: string
  thumbnail?: string
  category: {
    name: string
  }
}

export default function FeaturedServices() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeaturedProducts()
  }, [])

  const fetchFeaturedProducts = async () => {
    try {
      const response = await api.get('/products/featured')
      setProducts(response.data.products.slice(0, 6))
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="section-title text-center">กำลังโหลด...</h2>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">ผลิตภัณฑ์และบริการ</h2>
          <p className="section-subtitle">
            สินเชื่อและบริการที่หลากหลาย เพื่อสนับสนุนธุรกิจของคุณ
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="card group">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg mb-4">
                <div className="bg-blue-600 text-white w-12 h-12 flex items-center justify-center rounded-lg text-xl font-bold">
                  {product.category.name.charAt(0)}
                </div>
              </div>
              <span className="text-sm text-blue-600 font-semibold mb-2 block">
                {product.category.name}
              </span>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                {product.name}
              </h3>
              <p className="text-gray-600 mb-4 line-clamp-3">
                {product.description}
              </p>
              <Link
                href={`/products/${product.slug}`}
                className="text-blue-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all"
              >
                ดูรายละเอียด <FaArrowRight />
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/products" className="btn-primary inline-block">
            ดูผลิตภัณฑ์ทั้งหมด
          </Link>
        </div>
      </div>
    </section>
  )
}
