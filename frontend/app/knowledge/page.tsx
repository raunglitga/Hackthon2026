'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FaBook, FaChartLine, FaGlobe, FaLightbulb, FaNewspaper, FaVideo } from 'react-icons/fa'

export default function KnowledgePage() {
  const [searchTerm, setSearchTerm] = useState('')

  const categories = [
    { 
      icon: <FaBook />, 
      title: 'คู่มือการส่งออก', 
      desc: 'เรียนรู้ขั้นตอนและกระบวนการส่งออก',
      href: '/knowledge/export-guide',
      color: 'bg-blue-500'
    },
    { 
      icon: <FaChartLine />, 
      title: 'วิเคราะห์ตลาด', 
      desc: 'ข้อมูลการตลาดและแนวโน้มการค้าโลก',
      href: '/knowledge/market-analysis',
      color: 'bg-green-500'
    },
    { 
      icon: <FaGlobe />, 
      title: 'ตลาดต่างประเทศ', 
      desc: 'ข้อมูลตลาดเป้าหมายในแต่ละประเทศ',
      href: '/knowledge/international-markets',
      color: 'bg-purple-500'
    },
    { 
      icon: <FaLightbulb />, 
      title: 'เคล็ดลับธุรกิจ', 
      desc: 'คำแนะนำจากผู้เชี่ยวชาญและผู้ประกอบการ',
      href: '/knowledge/business-tips',
      color: 'bg-orange-500'
    },
    { 
      icon: <FaNewspaper />, 
      title: 'บทความ', 
      desc: 'บทความความรู้และข่าวสารด้านการค้า',
      href: '/knowledge/articles',
      color: 'bg-red-500'
    },
    { 
      icon: <FaVideo />, 
      title: 'วิดีโอสัมมนา', 
      desc: 'วิดีโอบรรยายและสัมมนาออนไลน์',
      href: '/knowledge/webinars',
      color: 'bg-indigo-500'
    },
  ]

  const featuredContent = [
    {
      title: 'เทรนด์การส่งออกปี 2026',
      category: 'วิเคราะห์ตลาด',
      date: '13 มกราคม 2026',
      image: '/images/trend-2026.jpg'
    },
    {
      title: 'วิธีขอสินเชื่อส่งออก',
      category: 'คู่มือ',
      date: '10 มกราคม 2026',
      image: '/images/loan-guide.jpg'
    },
    {
      title: 'ตลาด ASEAN โอกาสทองของธุรกิจไทย',
      category: 'ตลาดต่างประเทศ',
      date: '5 มกราคม 2026',
      image: '/images/asean-market.jpg'
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">ศูนย์ความรู้</h1>
          <p className="text-xl md:text-2xl max-w-3xl mb-8">
            แหล่งรวมความรู้ ข้อมูล และเครื่องมือสำหรับผู้ส่งออกไทย
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl">
            <div className="relative">
              <input
                type="text"
                placeholder="ค้นหาบทความ คู่มือ หรือหัวข้อที่สนใจ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 rounded-lg text-gray-900 text-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary-blue text-white px-6 py-2 rounded-lg hover:bg-blue-800">
                ค้นหา
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Knowledge Categories */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">หมวดหมู่ความรู้</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat, index) => (
              <Link
                key={index}
                href={cat.href}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 group"
              >
                <div className={`${cat.color} w-16 h-16 rounded-lg flex items-center justify-center text-white text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-primary-blue">
                  {cat.title}
                </h3>
                <p className="text-gray-600">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="bg-white py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-12">เนื้อหาแนะนำ</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredContent.map((content, index) => (
              <div key={index} className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-to-br from-primary-blue to-blue-600"></div>
                <div className="p-6">
                  <div className="text-sm text-primary-blue font-medium mb-2">{content.category}</div>
                  <h3 className="text-xl font-bold mb-2">{content.title}</h3>
                  <p className="text-gray-500 text-sm">{content.date}</p>
                  <Link href="#" className="text-primary-blue font-medium mt-4 inline-block hover:underline">
                    อ่านเพิ่มเติม →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">เครื่องมือช่วยเหลือ</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Link href="https://terak.exim.go.th" className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-bold text-primary-blue mb-4">TERAK</h3>
              <p className="text-gray-600 mb-4">
                ประเมินความพร้อมในการส่งออกและรับคำแนะนำเฉพาะสำหรับธุรกิจของคุณ
              </p>
              <span className="text-primary-blue font-medium">เริ่มใช้งาน →</span>
            </Link>
            <Link href="/exchange-rates" className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <h3 className="text-2xl font-bold text-primary-blue mb-4">อัตราแลกเปลี่ยน</h3>
              <p className="text-gray-600 mb-4">
                ตรวจสอบอัตราแลกเปลี่ยนเงินตราต่างประเทศแบบเรียลไทม์
              </p>
              <span className="text-primary-blue font-medium">ดูอัตรา →</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
