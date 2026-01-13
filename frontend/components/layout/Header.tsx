'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FaBars, FaTimes, FaUser, FaSearch } from 'react-icons/fa'
import { useAuthStore } from '@/store/authStore'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout } = useAuthStore()

  const mainMenu = [
    { label: 'หน้าหลัก', href: '/' },
    { label: 'เกี่ยวกับเรา', href: '/about' },
    { label: 'ผลิตภัณฑ์และบริการ', href: '/products' },
    { label: 'ศูนย์ความรู้', href: '/knowledge' },
    { label: 'อัตราแลกเปลี่ยน', href: '/exchange-rates' },
    { label: 'ข่าวสาร', href: '/news' },
    { label: 'CEO TALK', href: '/ceo-talk' },
    { label: 'ติดต่อเรา', href: '/contact' },
  ]

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-primary-blue text-white">
        <div className="container-custom">
          <div className="flex justify-between items-center py-2 text-sm">
            <div className="flex gap-4">
              <Link href="/about" className="hover:underline">เกี่ยวกับ EXIM</Link>
              <Link href="/careers" className="hover:underline">ร่วมงานกับเรา</Link>
              <Link href="/faq" className="hover:underline">คำถามที่พบบ่อย</Link>
            </div>
            <div className="flex gap-4 items-center">
              <button className="hover:underline">TH</button>
              <span>|</span>
              <button className="hover:underline">EN</button>
              {user ? (
                <>
                  <span>|</span>
                  <Link href="/dashboard" className="hover:underline flex items-center gap-2">
                    <FaUser size={14} />
                    {user.firstName || user.email}
                  </Link>
                  <button onClick={logout} className="hover:underline">ออกจากระบบ</button>
                </>
              ) : (
                <>
                  <span>|</span>
                  <Link href="/login" className="hover:underline">เข้าสู่ระบบ</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="bg-primary-blue text-white w-16 h-16 flex items-center justify-center rounded-lg font-bold text-xl">
              EXIM
            </div>
            <div>
              <div className="font-bold text-xl text-primary-blue">EXIM BANK</div>
              <div className="text-sm text-gray-600">ธนาคารเพื่อการส่งออกและนำเข้าแห่งประเทศไทย</div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-6">
            {mainMenu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-primary-blue font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <button className="text-gray-700 hover:text-primary-blue">
              <FaSearch size={20} />
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <nav className="container-custom py-4 flex flex-col gap-4">
            {mainMenu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-primary-blue font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
