'use client'

import { useState } from 'react'
import { FaSearch, FaChevronDown, FaChevronUp } from 'react-icons/fa'

interface FAQItem {
  id: number
  category: string
  question: string
  answer: string
}

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const categories = [
    { value: 'all', label: 'ทั้งหมด' },
    { value: 'products', label: 'ผลิตภัณฑ์และบริการ' },
    { value: 'application', label: 'การสมัครสินเชื่อ' },
    { value: 'account', label: 'บัญชีและการใช้งาน' },
    { value: 'payment', label: 'การชำระเงิน' },
    { value: 'general', label: 'คำถามทั่วไป' },
  ]

  const faqs: FAQItem[] = [
    {
      id: 1,
      category: 'products',
      question: 'EXIM Bank มีผลิตภัณฑ์อะไรบ้าง?',
      answer: 'เรามีผลิตภัณฑ์หลักๆ คือ 1) สินเชื่อการค้าระหว่างประเทศ (Pre-Shipment, Post-Shipment, L/C, T/R) 2) สินเชื่อโครงการ 3) โปรแกรมพิเศษสำหรับ SME (SME Banmai, KM Startup, Green Finance) และ 4) การประกันและค้ำประกัน',
    },
    {
      id: 2,
      category: 'products',
      question: 'อัตราดอกเบี้ยเป็นอย่างไร?',
      answer: 'อัตราดอกเบี้ยขึ้นอยู่กับประเภทผลิตภัณฑ์และความเสี่ยงของธุรกิจ เรามีอัตราดอกเบี้ยที่แข่งขันได้และต่ำกว่าตลาดสำหรับ SME กรุณาติดต่อเจ้าหน้าที่เพื่อขอใบเสนอราคาที่เหมาะกับธุรกิจของคุณ',
    },
    {
      id: 3,
      category: 'application',
      question: 'ใครสามารถขอสินเชื่อจาก EXIM Bank ได้บ้าง?',
      answer: 'ธุรกิจที่จดทะเบียนในประเทศไทยและมีกิจกรรมที่เกี่ยวข้องกับการส่งออกหรือการค้าระหว่างประเทศ รวมถึง SME ที่ต้องการขยายตลาดไปต่างประเทศ',
    },
    {
      id: 4,
      category: 'application',
      question: 'ต้องเตรียมเอกสารอะไรบ้างในการสมัครสินเชื่อ?',
      answer: 'เอกสารที่จำเป็นประกอบด้วย: 1) หนังสือจดทะเบียนบริษัท 2) งบการเงิน 3 ปีย้อนหลัง 3) ใบรับรองภาษี 4) สัญญาส่งออก/ใบสั่งซื้อ 5) แผนธุรกิจ 6) เอกสารประกอบอื่นๆ ตามที่ธนาคารร้องขอ',
    },
    {
      id: 5,
      category: 'application',
      question: 'ใช้เวลานานเท่าไหร่ในการอนุมัติสินเชื่อ?',
      answer: 'ระยะเวลาการพิจารณาขึ้นอยู่กับความซับซ้อนของสินเชื่อ โดยทั่วไป สินเชื่อทั่วไปใช้เวลา 7-14 วันทำการ สำหรับสินเชื่อโครงการขนาดใหญ่อาจใช้เวลา 1-2 เดือน',
    },
    {
      id: 6,
      category: 'application',
      question: 'ต้องมีหลักประกันหรือไม่?',
      answer: 'ขึ้นอยู่กับประเภทสินเชื่อและวงเงิน บางผลิตภัณฑ์อาจไม่ต้องการหลักประกัน หรือใช้สินค้าส่งออกเป็นหลักประกัน กรุณาปรึกษาเจ้าหน้าที่สินเชื่อเพื่อทราบรายละเอียดเฉพาะ',
    },
    {
      id: 7,
      category: 'account',
      question: 'จะสร้างบัญชี MY EXIM อย่างไร?',
      answer: 'คุณสามารถสมัครผ่านเว็บไซต์ myexim.exim.go.th โดยกรอกข้อมูลบริษัทและอัปโหลดเอกสารประกอบ หลังจากนั้นทีมงานจะตรวจสอบและอนุมัติภายใน 1-2 วันทำการ',
    },
    {
      id: 8,
      category: 'account',
      question: 'ลืมรหัสผ่านต้องทำอย่างไร?',
      answer: 'คลิกที่ "ลืมรหัสผ่าน" บนหน้าเข้าสู่ระบบ และป้อนอีเมลที่ลงทะเบียนไว้ ระบบจะส่งลิงก์รีเซ็ตรหัสผ่านให้ทางอีเมล หากมีปัญหาติดต่อ 0 2169 9999',
    },
    {
      id: 9,
      category: 'payment',
      question: 'ชำระเงินได้ช่องทางไหนบ้าง?',
      answer: 'สามารถชำระผ่าน 1) โอนเงินธนาคาร 2) เช็ค 3) หักบัญชีอัตโนมัติ 4) ชำระที่สำนักงาน EXIM Bank โดยตรง รายละเอียดการชำระจะระบุในสัญญาเงินกู้',
    },
    {
      id: 10,
      category: 'payment',
      question: 'ถ้าชำระเงินล่าช้าจะเกิดอะไรขึ้น?',
      answer: 'หากชำระเงินล่าช้าจะมีดอกเบี้ยปรับตามที่ระบุในสัญญา และอาจส่งผลต่อวงเงินสินเชื่อในอนาคต กรุณาติดต่อเจ้าหน้าที่หากมีปัญหาในการชำระเพื่อหาทางออกร่วมกัน',
    },
    {
      id: 11,
      category: 'general',
      question: 'EXIM Bank ต่างจากธนาคารทั่วไปอย่างไร?',
      answer: 'EXIM Bank เป็นสถาบันการเงินเฉพาะกิจของรัฐที่มุ่งเน้นสนับสนุนผู้ส่งออกและการค้าระหว่างประเทศ เรามีผลิตภัณฑ์และบริการเฉพาะทาง อัตราดอกเบี้ยพิเศษ และทีมผู้เชี่ยวชาญด้านการส่งออก',
    },
    {
      id: 12,
      category: 'general',
      question: 'มีบริการให้คำปรึกษาหรือไม่?',
      answer: 'มีครับ เรามีทีมผู้เชี่ยวชาญที่พร้อมให้คำปรึกษาเกี่ยวกับการส่งออก การเลือกผลิตภัณฑ์ที่เหมาะสม และการวางแผนการเงิน สามารถนัดหมายได้ที่ 0 2169 9999',
    },
    {
      id: 13,
      category: 'general',
      question: 'TERAK คืออะไร?',
      answer: 'TERAK (Thailand Export Readiness Assessment & Knowledge Management) เป็นระบบประเมินความพร้อมในการส่งออกและฐานข้อมูลความรู้ ช่วยผู้ประกอบการวิเคราะห์ธุรกิจและรับคำแนะนำเฉพาะทาง',
    },
    {
      id: 14,
      category: 'general',
      question: 'ติดต่อ EXIM Bank ได้อย่างไร?',
      answer: 'โทร: 0 2169 9999 | อีเมล: info@exim.go.th | LINE: @eximthailand | เว็บไซต์: www.exim.go.th | เวลาทำการ: จันทร์-ศุกร์ 8:30-16:30 น.',
    },
  ]

  const filteredFAQs = faqs.filter((faq) => {
    const matchCategory = selectedCategory === 'all' || faq.category === selectedCategory
    const matchSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    return matchCategory && matchSearch
  })

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">คำถามที่พบบ่อย (FAQ)</h1>
          <p className="text-xl md:text-2xl max-w-3xl mb-8">
            ค้นหาคำตอบสำหรับคำถามที่พบบ่อยเกี่ยวกับผลิตภัณฑ์และบริการของเรา
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl relative">
            <input
              type="text"
              placeholder="ค้นหาคำถาม..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 pr-12 rounded-lg text-gray-900 text-lg focus:outline-none focus:ring-2 focus:ring-white"
            />
            <FaSearch className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
          </div>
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

      {/* FAQ List */}
      <section className="py-12">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {filteredFAQs.length > 0 ? (
              <div className="space-y-4">
                {filteredFAQs.map((faq) => (
                  <div key={faq.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                    <button
                      onClick={() => toggleExpand(faq.id)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                    >
                      <h3 className="text-lg font-bold text-gray-900 pr-4">{faq.question}</h3>
                      {expandedId === faq.id ? (
                        <FaChevronUp className="text-primary-blue text-xl flex-shrink-0" />
                      ) : (
                        <FaChevronDown className="text-primary-blue text-xl flex-shrink-0" />
                      )}
                    </button>
                    {expandedId === faq.id && (
                      <div className="px-6 pb-5 pt-2 border-t">
                        <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-lg shadow-md">
                <p className="text-gray-600 text-lg">ไม่พบคำถามที่ตรงกับการค้นหา</p>
                <button
                  onClick={() => {
                    setSearchTerm('')
                    setSelectedCategory('all')
                  }}
                  className="mt-4 text-primary-blue font-medium hover:underline"
                >
                  แสดงคำถามทั้งหมด
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-white py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { number: '14+', label: 'คำถามที่พบบ่อย', icon: '❓' },
              { number: '6', label: 'หมวดหมู่', icon: '📁' },
              { number: '24/7', label: 'ระบบออนไลน์', icon: '🌐' },
            ].map((stat, index) => (
              <div key={index} className="p-6">
                <div className="text-5xl mb-4">{stat.icon}</div>
                <div className="text-4xl font-bold text-primary-blue mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">ไม่พบคำตอบที่คุณต้องการ?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            ทีมงานของเราพร้อมให้คำปรึกษาและตอบคำถามเพิ่มเติม
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/contact" className="btn-primary bg-white text-primary-blue hover:bg-gray-100">
              ติดต่อเรา
            </a>
            <a href="tel:021699999" className="btn-primary bg-transparent border-2 border-white hover:bg-white hover:text-primary-blue">
              โทร 0 2169 9999
            </a>
            <a href="https://line.me/R/ti/p/@eximthailand" className="btn-primary bg-green-500 hover:bg-green-600 border-0">
              LINE @eximthailand
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
