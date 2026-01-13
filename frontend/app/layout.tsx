import './globals.css'
import type { Metadata } from 'next'
import { Sarabun } from 'next/font/google'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const sarabun = Sarabun({ 
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['thai', 'latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ธนาคารเพื่อการส่งออกและนำเข้าแห่งประเทศไทย | EXIM Bank Thailand',
  description: 'สถาบันการเงินเฉพาะกิจที่จัดตั้งขึ้นเพื่อสนับสนุนผู้ส่งออกและผู้ประกอบการไทย ในการขยายตลาดสู่ต่างประเทศ',
  keywords: 'EXIM Bank, Export, Import, Thailand, สินเชื่อส่งออก, วงเงินส่งออก',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th">
      <body className={sarabun.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <ToastContainer 
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          closeOnClick
          pauseOnHover
        />
      </body>
    </html>
  )
}
