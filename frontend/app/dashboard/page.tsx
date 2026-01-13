'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import axios from '@/lib/axios'
import Link from 'next/link'
import {
  FaFileAlt,
  FaChartLine,
  FaBell,
  FaUser,
  FaClock,
  FaCheckCircle,
  FaExclamationCircle,
  FaArrowRight,
} from 'react-icons/fa'

interface Application {
  id: string
  productName: string
  amount: number
  status: string
  createdAt: string
}

interface Notification {
  id: string
  title: string
  message: string
  type: string
  createdAt: string
  read: boolean
}

export default function DashboardPage() {
  const router = useRouter()
  const { user, logout } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const [applications, setApplications] = useState<Application[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [stats, setStats] = useState({
    totalApplications: 0,
    pendingApplications: 0,
    approvedApplications: 0,
    totalLoanAmount: 0,
  })

  useEffect(() => {
    if (!user) {
      router.push('/login')
      return
    }
    fetchDashboardData()
  }, [user, router])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const [appsResponse] = await Promise.all([
        axios.get('/applications/my-applications'),
      ])

      const apps = appsResponse.data.applications || []
      setApplications(apps.slice(0, 5))

      // Calculate stats
      setStats({
        totalApplications: apps.length,
        pendingApplications: apps.filter((a: Application) => a.status === 'PENDING').length,
        approvedApplications: apps.filter((a: Application) => a.status === 'APPROVED').length,
        totalLoanAmount: apps
          .filter((a: Application) => a.status === 'APPROVED')
          .reduce((sum: number, a: Application) => sum + a.amount, 0),
      })

      // Mock notifications
      setNotifications([
        {
          id: '1',
          title: 'คำขอสินเชื่อได้รับการอนุมัติ',
          message: 'คำขอสินเชื่อการค้าระหว่างประเทศของคุณได้รับการอนุมัติแล้ว',
          type: 'success',
          createdAt: new Date().toISOString(),
          read: false,
        },
        {
          id: '2',
          title: 'เอกสารเพิ่มเติมที่จำเป็น',
          message: 'กรุณาส่งเอกสารเพิ่มเติมสำหรับคำขอสินเชื่อ #2024001',
          type: 'warning',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          read: false,
        },
      ])
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      UNDER_REVIEW: 'bg-blue-100 text-blue-800',
      APPROVED: 'bg-green-100 text-green-800',
      REJECTED: 'bg-red-100 text-red-800',
      DISBURSED: 'bg-purple-100 text-purple-800',
    }
    return styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-800'
  }

  const getStatusText = (status: string) => {
    const text = {
      PENDING: 'รอดำเนินการ',
      UNDER_REVIEW: 'กำลังพิจารณา',
      APPROVED: 'อนุมัติแล้ว',
      REJECTED: 'ไม่อนุมัติ',
      DISBURSED: 'เบิกจ่ายแล้ว',
    }
    return text[status as keyof typeof text] || status
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-blue mx-auto mb-4"></div>
          <p className="text-gray-600">กำลังโหลด...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container-custom py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">แดชบอร์ด</h1>
              <p className="text-gray-600 mt-1">ยินดีต้อนรับ, {user?.company?.name || user?.email}</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-600 hover:text-primary-blue">
                <FaBell className="text-2xl" />
                <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              <Link href="/profile" className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100">
                <div className="w-10 h-10 bg-primary-blue text-white rounded-full flex items-center justify-center">
                  <FaUser />
                </div>
                <span className="font-medium">{user?.email}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            {
              icon: <FaFileAlt />,
              label: 'คำขอทั้งหมด',
              value: stats.totalApplications,
              color: 'bg-blue-500',
            },
            {
              icon: <FaClock />,
              label: 'รอพิจารณา',
              value: stats.pendingApplications,
              color: 'bg-yellow-500',
            },
            {
              icon: <FaCheckCircle />,
              label: 'อนุมัติแล้ว',
              value: stats.approvedApplications,
              color: 'bg-green-500',
            },
            {
              icon: <FaChartLine />,
              label: 'วงเงินรวม',
              value: `฿${(stats.totalLoanAmount / 1000000).toFixed(2)}M`,
              color: 'bg-purple-500',
            },
          ].map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl`}>
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Applications List */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b flex items-center justify-between">
                <h2 className="text-xl font-bold">คำขอสินเชื่อล่าสุด</h2>
                <Link href="/applications" className="text-primary-blue hover:underline text-sm font-medium">
                  ดูทั้งหมด
                </Link>
              </div>
              <div className="divide-y">
                {applications.length > 0 ? (
                  applications.map((app) => (
                    <div key={app.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 mb-1">{app.productName}</h3>
                          <p className="text-sm text-gray-600">
                            วงเงิน: {app.amount.toLocaleString()} บาท
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(app.status)}`}>
                          {getStatusText(app.status)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{new Date(app.createdAt).toLocaleDateString('th-TH')}</span>
                        <Link href={`/applications/${app.id}`} className="text-primary-blue hover:underline">
                          ดูรายละเอียด →
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-12 text-center text-gray-500">
                    <FaFileAlt className="text-5xl mx-auto mb-4 opacity-30" />
                    <p>ยังไม่มีคำขอสินเชื่อ</p>
                    <Link href="/products" className="btn-primary mt-4 inline-block">
                      เริ่มสมัครสินเชื่อ
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Notifications & Quick Actions */}
          <div className="space-y-6">
            {/* Notifications */}
            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b">
                <h2 className="text-xl font-bold">การแจ้งเตือน</h2>
              </div>
              <div className="divide-y max-h-96 overflow-y-auto">
                {notifications.map((notif) => (
                  <div key={notif.id} className={`px-6 py-4 ${!notif.read ? 'bg-blue-50' : ''}`}>
                    <div className="flex items-start gap-3">
                      {notif.type === 'success' ? (
                        <FaCheckCircle className="text-green-500 mt-1" />
                      ) : (
                        <FaExclamationCircle className="text-yellow-500 mt-1" />
                      )}
                      <div className="flex-1">
                        <h4 className="font-bold text-sm mb-1">{notif.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">{notif.message}</p>
                        <span className="text-xs text-gray-500">
                          {new Date(notif.createdAt).toLocaleDateString('th-TH')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">ดำเนินการด่วน</h2>
              <div className="space-y-3">
                <Link
                  href="/products"
                  className="flex items-center justify-between p-3 bg-primary-blue text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <span>สมัครสินเชื่อใหม่</span>
                  <FaArrowRight />
                </Link>
                <Link
                  href="/exchange-rates"
                  className="flex items-center justify-between p-3 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <span>ตรวจสอบอัตราแลกเปลี่ยน</span>
                  <FaArrowRight />
                </Link>
                <Link
                  href="/contact"
                  className="flex items-center justify-between p-3 bg-gray-100 text-gray-900 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <span>ติดต่อเจ้าหน้าที่</span>
                  <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
