'use client'

import { useState } from 'react'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebookF, FaLine } from 'react-icons/fa'
import axios from '@/lib/axios'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await axios.post('/contact', formData)
      setSubmitted(true)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch (error) {
      console.error('Failed to submit contact form:', error)
      alert('เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">ติดต่อเรา</h1>
          <p className="text-xl max-w-3xl">
            ติดต่อสอบถามข้อมูล ปรึกษาผลิตภัณฑ์ หรือขอรับคำแนะนำจากผู้เชี่ยวชาญของเรา
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-6 -mt-20 relative z-10">
            {[
              {
                icon: <FaPhone />,
                title: 'โทรศัพท์',
                info: '0 2169 9999',
                color: 'bg-blue-500',
              },
              {
                icon: <FaEnvelope />,
                title: 'อีเมล',
                info: 'info@exim.go.th',
                color: 'bg-green-500',
              },
              {
                icon: <FaLine />,
                title: 'LINE',
                info: '@eximthailand',
                color: 'bg-green-600',
              },
              {
                icon: <FaClock />,
                title: 'เวลาทำการ',
                info: 'จ.-ศ. 8:30-16:30',
                color: 'bg-orange-500',
              },
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
                <div className={`${item.color} w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4`}>
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.info}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="pb-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-6">ส่งข้อความถึงเรา</h2>
              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
                  <div className="text-green-600 text-5xl mb-4">✓</div>
                  <h3 className="text-2xl font-bold text-green-900 mb-2">ส่งข้อความสำเร็จ</h3>
                  <p className="text-green-700 mb-6">
                    ขอบคุณที่ติดต่อเรา เราจะติดต่อกลับโดยเร็วที่สุด
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-primary bg-green-600 hover:bg-green-700"
                  >
                    ส่งข้อความอื่น
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">ชื่อ-นามสกุล *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">อีเมล *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">เบอร์โทรศัพท์</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">หัวข้อ *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    >
                      <option value="">เลือกหัวข้อ</option>
                      <option value="general">สอบถามทั่วไป</option>
                      <option value="product">สอบถามผลิตภัณฑ์</option>
                      <option value="application">การสมัครสินเชื่อ</option>
                      <option value="complaint">ร้องเรียน</option>
                      <option value="other">อื่นๆ</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">ข้อความ *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full disabled:opacity-50"
                  >
                    {loading ? 'กำลังส่ง...' : 'ส่งข้อความ'}
                  </button>
                </form>
              )}
            </div>

            {/* Office Info */}
            <div>
              <h2 className="text-3xl font-bold mb-6">สำนักงานใหญ่</h2>
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <div className="flex items-start gap-4 mb-6">
                  <FaMapMarkerAlt className="text-primary-blue text-2xl mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">ธนาคารเพื่อการส่งออกและนำเข้าแห่งประเทศไทย</h3>
                    <p className="text-gray-600">
                      1193 ถนนพหลโยธิน แขวงสามเสนใน<br />
                      เขตพญาไท กรุงเทพมหานคร 10400
                    </p>
                  </div>
                </div>
                
                <div className="border-t pt-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <FaPhone className="text-primary-blue" />
                    <span>0 2169 9999</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <FaEnvelope className="text-primary-blue" />
                    <span>info@exim.go.th</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <FaClock className="text-primary-blue" />
                    <span>จันทร์-ศุกร์ 8:30-16:30 น.</span>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">แผนที่ Google Maps</p>
              </div>

              {/* Social Media */}
              <div className="mt-6">
                <h3 className="font-bold mb-4">ติดตามเราบน</h3>
                <div className="flex gap-4">
                  <a
                    href="https://facebook.com/eximthailand"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700"
                  >
                    <FaFacebookF />
                  </a>
                  <a
                    href="https://line.me/R/ti/p/@eximthailand"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600"
                  >
                    <FaLine />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
