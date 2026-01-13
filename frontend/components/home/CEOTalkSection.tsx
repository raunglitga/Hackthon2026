'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import api from '@/lib/axios'
import { FaYoutube, FaPlay } from 'react-icons/fa'

interface CEOTalk {
  id: string
  companyName: string
  title: string
  slug: string
  description: string
  videoUrl: string
  thumbnail?: string
}

export default function CEOTalkSection() {
  const [talks, setTalks] = useState<CEOTalk[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCEOTalks()
  }, [])

  const fetchCEOTalks = async () => {
    try {
      const response = await api.get('/ceo-talks/featured')
      setTalks(response.data.ceoTalks.slice(0, 3))
    } catch (error) {
      console.error('Error fetching CEO talks:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return null
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="section-title flex items-center gap-3">
              <FaYoutube className="text-red-600" />
              CEO TALK
            </h2>
            <p className="section-subtitle">
              เรื่องราวความสำเร็จจากผู้ประกอบการไทย
            </p>
          </div>
          <Link href="/ceo-talk" className="btn-outline hidden md:inline-block">
            ดูทั้งหมด
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {talks.map((talk) => (
            <Link
              key={talk.id}
              href={`/ceo-talk/${talk.slug}`}
              className="group"
            >
              <div className="relative bg-gray-800 h-48 rounded-lg mb-4 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
                  <FaPlay className="text-white text-5xl opacity-80 group-hover:scale-110 transition-transform" />
                </div>
                <div className="absolute top-3 right-3 bg-red-600 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                  <FaYoutube /> Video
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                {talk.title}
              </h3>
              <p className="text-sm text-gray-600 mb-2">{talk.companyName}</p>
              <p className="text-gray-600 text-sm line-clamp-2">
                {talk.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link href="/ceo-talk" className="btn-primary">
            ดูทั้งหมด
          </Link>
        </div>
      </div>
    </section>
  )
}
