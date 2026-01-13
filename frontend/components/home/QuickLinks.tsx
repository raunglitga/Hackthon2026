import Link from 'next/link'
import { FaFileAlt, FaCalculator, FaUsers, FaPhone, FaMapMarkerAlt, FaDownload } from 'react-icons/fa'

const links = [
  { icon: FaFileAlt, label: 'สมัครสินเชื่อ', href: '/apply', color: 'bg-blue-600' },
  { icon: FaCalculator, label: 'คำนวณอัตราแลกเปลี่ยน', href: '/exchange-rates', color: 'bg-green-600' },
  { icon: FaUsers, label: 'MY EXIM Portal', href: '/dashboard', color: 'bg-purple-600' },
  { icon: FaPhone, label: 'ติดต่อเรา', href: '/contact', color: 'bg-red-600' },
  { icon: FaMapMarkerAlt, label: 'สาขาใกล้บ้าน', href: '/branches', color: 'bg-orange-600' },
  { icon: FaDownload, label: 'ดาวน์โหลดเอกสาร', href: '/downloads', color: 'bg-indigo-600' },
]

export default function QuickLinks() {
  return (
    <section className="py-8 bg-gray-50 border-b">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow group"
            >
              <div className={`${link.color} text-white p-4 rounded-full mb-3 group-hover:scale-110 transition-transform`}>
                <link.icon size={24} />
              </div>
              <span className="text-sm font-medium text-center text-gray-700 group-hover:text-blue-600">
                {link.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
