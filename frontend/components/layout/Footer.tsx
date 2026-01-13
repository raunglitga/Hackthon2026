import Link from 'next/link'
import { FaFacebookF, FaTwitter, FaYoutube, FaLine } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">เกี่ยวกับ EXIM Bank</h3>
            <p className="text-gray-400 text-sm mb-4">
              ธนาคารเพื่อการส่งออกและนำเข้าแห่งประเทศไทย 
              สถาบันการเงินเฉพาะกิจที่จัดตั้งขึ้นเพื่อสนับสนุนผู้ส่งออกไทย
            </p>
            <div className="flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" 
                className="bg-blue-600 p-2 rounded-full hover:bg-blue-700 transition-colors">
                <FaFacebookF size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="bg-blue-400 p-2 rounded-full hover:bg-blue-500 transition-colors">
                <FaTwitter size={18} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                className="bg-red-600 p-2 rounded-full hover:bg-red-700 transition-colors">
                <FaYoutube size={18} />
              </a>
              <a href="https://line.me" target="_blank" rel="noopener noreferrer"
                className="bg-green-500 p-2 rounded-full hover:bg-green-600 transition-colors">
                <FaLine size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-4">บริการของเรา</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="text-gray-400 hover:text-white">สินเชื่อส่งออก</Link></li>
              <li><Link href="/products" className="text-gray-400 hover:text-white">สินเชื่อโครงการ</Link></li>
              <li><Link href="/products" className="text-gray-400 hover:text-white">สินเชื่อ SME</Link></li>
              <li><Link href="/products" className="text-gray-400 hover:text-white">การค้ำประกันและประกันภัย</Link></li>
              <li><Link href="/products" className="text-gray-400 hover:text-white">บริการที่ปรึกษา</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">ลิงก์ด่วน</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/exchange-rates" className="text-gray-400 hover:text-white">อัตราแลกเปลี่ยน</Link></li>
              <li><Link href="/news" className="text-gray-400 hover:text-white">ข่าวสาร</Link></li>
              <li><Link href="/ceo-talk" className="text-gray-400 hover:text-white">CEO TALK</Link></li>
              <li><Link href="/knowledge" className="text-gray-400 hover:text-white">ศูนย์ความรู้</Link></li>
              <li><Link href="/events" className="text-gray-400 hover:text-white">กิจกรรม</Link></li>
              <li><Link href="/downloads" className="text-gray-400 hover:text-white">ดาวน์โหลดเอกสาร</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">ติดต่อเรา</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <strong className="text-white">สำนักงานใหญ่</strong><br />
                1193 ถนนพหลโยธิน<br />
                แขวงพญาไท เขตพญาไท<br />
                กรุงเทพมหานคร 10400
              </li>
              <li className="pt-2">
                <strong className="text-white">โทรศัพท์:</strong> 02-271-3700
              </li>
              <li>
                <strong className="text-white">อีเมล:</strong> info@exim.go.th
              </li>
              <li>
                <strong className="text-white">Call Center:</strong> 1111
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2026 ธนาคารเพื่อการส่งออกและนำเข้าแห่งประเทศไทย สงวนลิขสิทธิ์</p>
            <div className="flex gap-4 mt-2 md:mt-0">
              <Link href="/privacy" className="hover:text-white">นโยบายความเป็นส่วนตัว</Link>
              <Link href="/terms" className="hover:text-white">ข้อกำหนดการใช้งาน</Link>
              <Link href="/sitemap" className="hover:text-white">แผนผังเว็บไซต์</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
