'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import axios from '@/lib/axios'
import { FaCalendar, FaTag, FaUser } from 'react-icons/fa'

interface Article {
  id: string
  title: string
  slug: string
  excerpt: string
  category: string
  author: string
  publishedAt: string
  imageUrl?: string
}

export default function NewsPage() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = [
    { value: 'all', label: 'ทั้งหมด' },
    { value: 'PRESS_RELEASE', label: 'ข่าวประชาสัมพันธ์' },
    { value: 'ANNOUNCEMENT', label: 'ประกาศ' },
    { value: 'EVENT', label: 'กิจกรรม' },
    { value: 'KNOWLEDGE', label: 'บทความความรู้' },
  ]

  useEffect(() => {
    fetchArticles()
  }, [selectedCategory])

  const fetchArticles = async () => {
    try {
      setLoading(true)
      const params = selectedCategory !== 'all' ? { category: selectedCategory } : {}
      const { data } = await axios.get('/articles', { params })
      setArticles(data.articles || [])
    } catch (error) {
      console.error('Failed to fetch articles:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">ข่าวสาร</h1>
          <p className="text-xl max-w-3xl">
            ข่าวประชาสัมพันธ์ บทความ และกิจกรรมล่าสุดจาก EXIM Bank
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

      {/* Articles List */}
      <section className="py-12">
        <div className="container-custom">
          {loading ? (
            <div className="space-y-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
                  <div className="flex gap-6">
                    <div className="w-64 h-48 bg-gray-200 rounded-lg flex-shrink-0"></div>
                    <div className="flex-1">
                      <div className="h-6 bg-gray-200 rounded mb-4 w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : articles.length > 0 ? (
            <>
              {/* Featured Article */}
              {articles.length > 0 && (
                <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-12">
                  <div className="md:flex">
                    <div className="md:w-1/2 h-96 bg-gradient-to-br from-primary-blue to-blue-600"></div>
                    <div className="md:w-1/2 p-8">
                      <div className="inline-block bg-primary-blue text-white px-4 py-1 rounded-full text-sm mb-4">
                        เด่นประจำวัน
                      </div>
                      <h2 className="text-3xl font-bold mb-4">{articles[0].title}</h2>
                      <p className="text-gray-600 mb-6 line-clamp-3">{articles[0].excerpt}</p>
                      <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                        <div className="flex items-center gap-2">
                          <FaCalendar />
                          {new Date(articles[0].publishedAt).toLocaleDateString('th-TH')}
                        </div>
                        <div className="flex items-center gap-2">
                          <FaUser />
                          {articles[0].author}
                        </div>
                      </div>
                      <Link
                        href={`/news/${articles[0].slug}`}
                        className="btn-primary inline-block"
                      >
                        อ่านเพิ่มเติม
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Articles Grid */}
              <div className="space-y-6">
                {articles.slice(1).map((article) => (
                  <div key={article.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden">
                    <div className="md:flex">
                      <div className="md:w-64 h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex-shrink-0"></div>
                      <div className="p-6 flex-1">
                        <div className="flex items-center gap-4 mb-3">
                          <span className="inline-flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                            <FaTag className="text-primary-blue" />
                            {article.category}
                          </span>
                          <span className="text-sm text-gray-500">
                            {new Date(article.publishedAt).toLocaleDateString('th-TH')}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-gray-900 hover:text-primary-blue">
                          <Link href={`/news/${article.slug}`}>
                            {article.title}
                          </Link>
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-2">{article.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-gray-500">
                            <FaUser />
                            <span className="text-sm">{article.author}</span>
                          </div>
                          <Link
                            href={`/news/${article.slug}`}
                            className="text-primary-blue font-medium hover:underline"
                          >
                            อ่านต่อ →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-md">
              <p className="text-gray-600 text-lg">ไม่พบข่าวสารในหมวดหมู่นี้</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-primary-blue text-white py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">ติดตามข่าวสารจาก EXIM Bank</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            สมัครรับข่าวสารและบทความล่าสุดส่งตรงถึงอีเมลคุณ
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="อีเมลของคุณ"
              className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-primary-blue px-8 py-3 rounded-lg font-medium hover:bg-gray-100">
              สมัคร
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
