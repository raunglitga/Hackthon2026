'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const slides = [
  {
    id: 1,
    title: 'สนับสนุนผู้ส่งออกไทย',
    subtitle: 'เพื่อความเข้มแข็งในตลาดโลก',
    description: 'ด้วยสินเชื่อและบริการที่หลากหลาย รองรับทุกความต้องการทางธุรกิจ',
    image: '/images/hero-1.jpg',
    cta: { text: 'สมัครสินเชื่อ', link: '/products' }
  },
  {
    id: 2,
    title: 'วงเงินสินเชื่อเพื่อการส่งออก',
    subtitle: 'อัตราดอกเบี้ยพิเศษ',
    description: 'รับวงเงินสูงสุด 500 ล้านบาท พร้อมอัตราดอกเบี้ยที่แข่งขันได้',
    image: '/images/hero-2.jpg',
    cta: { text: 'ดูรายละเอียด', link: '/products/export-credit' }
  },
  {
    id: 3,
    title: 'MY EXIM Portal',
    subtitle: 'สมัครและติดตามสถานะออนไลน์',
    description: 'สะดวก รวดเร็ว จากที่บ้าน สมัครสินเชื่อและจัดการเอกสารได้ง่ายๆ',
    image: '/images/hero-3.jpg',
    cta: { text: 'เริ่มใช้งาน', link: '/register' }
  }
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <section className="relative h-[500px] md:h-[600px] bg-gradient-to-r from-blue-900 to-blue-700 overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10"></div>

      {/* Content */}
      <div className="relative z-20 container-custom h-full flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
            {slides[currentSlide].title}
          </h1>
          <h2 className="text-2xl md:text-3xl mb-4 text-blue-200">
            {slides[currentSlide].subtitle}
          </h2>
          <p className="text-lg md:text-xl mb-8 text-gray-200">
            {slides[currentSlide].description}
          </p>
          <Link
            href={slides[currentSlide].cta.link}
            className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg"
          >
            {slides[currentSlide].cta.text}
          </Link>
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-8 right-8 z-20 flex gap-4">
        <button
          onClick={prevSlide}
          className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full transition-colors"
          aria-label="Previous slide"
        >
          <FaChevronLeft size={20} />
        </button>
        <button
          onClick={nextSlide}
          className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full transition-colors"
          aria-label="Next slide"
        >
          <FaChevronRight size={20} />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              currentSlide === index ? 'w-8 bg-white' : 'w-2 bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
