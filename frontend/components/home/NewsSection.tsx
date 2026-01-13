'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import api from '@/lib/axios'
import { FaCalendar, FaArrowRight } from 'react-icons/fa'

interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  featuredImage?: string
  publishedAt: string
  category: {
    name: string
  }
}

export default function NewsSection() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchArticles()
  }, [])

  const fetchArticles = async () => {
    try {
      const response = await api.get('/articles/featured')
      setArticles(response.data.articles.slice(0, 3))
    } catch (error) {
      console.error('Error fetching articles:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return null
  }

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="section-title">ข่าวสารและกิจกรรม</h2>
            <p className="section-subtitle">อัพเดทข่าวสารล่าสุดจาก EXIM Bank</p>
          </div>
          <Link href="/news" className="btn-outline hidden md:inline-block">
            ข่าวสารทั้งหมด
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link
              key={article.id}
              href={`/news/${article.slug}`}
              className="group"
            >
              <div className="bg-gray-200 h-48 rounded-lg mb-4 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-6xl font-bold group-hover:scale-105 transition-transform">
                  📰
                </div>
              </div>
              <span className="text-sm text-blue-600 font-semibold">
                {article.category.name}
              </span>
              <h3 className="text-xl font-bold mt-2 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                {article.title}
              </h3>
              <p className="text-gray-600 mb-3 line-clamp-3">
                {article.excerpt || article.title}
              </p>
              <div className="flex items-center text-sm text-gray-500">
                <FaCalendar className="mr-2" />
                {new Date(article.publishedAt).toLocaleDateString('th-TH', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link href="/news" className="btn-primary">
            ข่าวสารทั้งหมด
          </Link>
        </div>
      </div>
    </section>
  )
}
