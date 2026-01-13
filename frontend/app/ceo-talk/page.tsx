'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import axios from '@/lib/axios'
import { FaPlay, FaCalendar, FaClock, FaQuoteLeft } from 'react-icons/fa'

interface CEOTalk {
  id: string
  title: string
  slug: string
  excerpt: string
  companyName: string
  publishedAt: string
  videoUrl?: string
  thumbnailUrl?: string
}

export default function CEOTalkPage() {
  const [ceoTalks, setCeoTalks] = useState<CEOTalk[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCEOTalks()
  }, [])

  const fetchCEOTalks = async () => {
    try {
      setLoading(true)
      const { data } = await axios.get('/ceo-talks')
      setCeoTalks(data.ceoTalks || [])
    } catch (error) {
      console.error('Failed to fetch CEO talks:', error)
    } finally {
      setLoading(false)
    }
  }

  const industries = [
    { name: 'อาหารและเครื่องดื่ม', count: 8 },
    { name: 'สุขภาพและสมุนไพร', count: 6 },
    { name: 'สิ่งทอและแฟชั่น', count: 4 },
    { name: 'อิเล็กทรอนิกส์และเทคโนโลยี', count: 3 },
    { name: 'การผลิตและบรรจุภัณฑ์', count: 5 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white py-20">
        <div className="container-custom">
          <div className="flex items-center gap-4 mb-6">
            <FaQuoteLeft className="text-5xl opacity-50" />
            <h1 className="text-4xl md:text-5xl font-bold">CEO Talk</h1>
          </div>
          <p className="text-xl md:text-2xl max-w-3xl">
            เรื่องราวความสำเร็จจากผู้ประกอบการที่ได้รับการสนับสนุนจาก EXIM Bank
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'เรื่องราวทั้งหมด', value: '26+' },
              { label: 'ธุรกิจที่ประสบความสำเร็จ', value: '26+' },
              { label: 'อุตสาหกรรม', value: '5+' },
              { label: 'ตลาดส่งออก', value: '30+' },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold text-primary-blue mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Filter */}
      <section className="py-8 bg-gray-100">
        <div className="container-custom">
          <h2 className="text-2xl font-bold mb-6">อุตสาหกรรม</h2>
          <div className="flex flex-wrap gap-3">
            <button className="px-6 py-2 bg-primary-blue text-white rounded-full font-medium">
              ทั้งหมด
            </button>
            {industries.map((industry, index) => (
              <button
                key={index}
                className="px-6 py-2 bg-white text-gray-700 rounded-full font-medium hover:bg-gray-200"
              >
                {industry.name} ({industry.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CEO Talks Grid */}
      <section className="py-12">
        <div className="container-custom">
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
                  <div className="h-56 bg-gray-200"></div>
                  <div className="p-6">
                    <div className="h-4 bg-gray-200 rounded mb-3"></div>
                    <div className="h-6 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : ceoTalks.length > 0 ? (
            <>
              {/* Featured CEO Talk */}
              {ceoTalks.length > 0 && (
                <div className="bg-white rounded-lg shadow-xl overflow-hidden mb-12">
                  <div className="md:flex">
                    <div className="md:w-1/2 relative h-96 bg-gradient-to-br from-primary-blue to-blue-600 flex items-center justify-center">
                      <FaPlay className="text-white text-6xl opacity-80 cursor-pointer hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="md:w-1/2 p-8">
                      <div className="inline-block bg-green-500 text-white px-4 py-1 rounded-full text-sm mb-4">
                        เรื่องเด่น
                      </div>
                      <h2 className="text-3xl font-bold mb-4">{ceoTalks[0].title}</h2>
                      <p className="text-gray-600 mb-6 line-clamp-3">{ceoTalks[0].excerpt}</p>
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center gap-2 text-gray-600">
                          <FaCalendar className="text-primary-blue" />
                          <span>{new Date(ceoTalks[0].publishedAt).toLocaleDateString('th-TH')}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <FaClock className="text-primary-blue" />
                          <span>10 นาที</span>
                        </div>
                      </div>
                      <Link
                        href={`/ceo-talk/${ceoTalks[0].slug}`}
                        className="btn-primary inline-block"
                      >
                        ดูเรื่องราว
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* CEO Talks Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {ceoTalks.slice(1).map((talk) => (
                  <div key={talk.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden group">
                    <div className="relative h-56 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                      <FaPlay className="text-white text-5xl opacity-70 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="p-6">
                      <div className="text-sm text-primary-blue font-medium mb-2">
                        {talk.companyName}
                      </div>
                      <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary-blue">
                        <Link href={`/ceo-talk/${talk.slug}`}>
                          {talk.title}
                        </Link>
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {talk.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{new Date(talk.publishedAt).toLocaleDateString('th-TH', { month: 'short', year: 'numeric' })}</span>
                        <span className="flex items-center gap-1">
                          <FaClock /> 10 นาที
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow-md">
              <p className="text-gray-600 text-lg">ไม่พบเรื่องราว CEO Talk</p>
            </div>
          )}
        </div>
      </section>

      {/* Success Stories Highlight */}
      <section className="bg-white py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">ธุรกิจที่ประสบความสำเร็จ</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Ice Coco', industry: 'อาหาร', market: 'ญี่ปุ่น, สิงคโปร์' },
              { name: 'BoostBerry', industry: 'เครื่องดื่ม', market: 'สหรัฐอเมริกา, ยุโรป' },
              { name: 'PASAYA', industry: 'สิ่งทอ', market: 'ออสเตรเลีย, แคนาดา' },
            ].map((story, index) => (
              <div key={index} className="p-6 bg-gradient-to-br from-blue-50 to-white rounded-lg border border-blue-100">
                <h3 className="text-xl font-bold text-primary-blue mb-2">{story.name}</h3>
                <p className="text-gray-600 mb-1"><strong>อุตสาหกรรม:</strong> {story.industry}</p>
                <p className="text-gray-600"><strong>ตลาด:</strong> {story.market}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">คุณอาจเป็นเรื่องราวต่อไป</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            เริ่มต้นเส้นทางส่งออกกับ EXIM Bank วันนี้ และสร้างความสำเร็จเช่นเดียวกับพวกเขา
          </p>
          <Link href="/contact" className="btn-primary bg-white text-primary-blue hover:bg-gray-100">
            ติดต่อเรา
          </Link>
        </div>
      </section>
    </div>
  )
}
