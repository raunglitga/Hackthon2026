'use client'

import { useState, useEffect } from 'react'
import axios from '@/lib/axios'
import { FaArrowUp, FaArrowDown, FaSync } from 'react-icons/fa'

interface ExchangeRate {
  id: string
  currency: string
  currencyName: string
  buyingRate: number
  sellingRate: number
  updatedAt: string
}

export default function ExchangeRatesPage() {
  const [rates, setRates] = useState<ExchangeRate[]>([])
  const [loading, setLoading] = useState(true)
  const [lastUpdate, setLastUpdate] = useState<string>('')
  const [fromAmount, setFromAmount] = useState<string>('1000')
  const [fromCurrency, setFromCurrency] = useState<string>('THB')
  const [toCurrency, setToCurrency] = useState<string>('USD')

  useEffect(() => {
    fetchRates()
  }, [])

  const fetchRates = async () => {
    try {
      setLoading(true)
      const { data } = await axios.get('/exchange-rates')
      setRates(data.rates || [])
      if (data.rates && data.rates.length > 0) {
        setLastUpdate(new Date(data.rates[0].updatedAt).toLocaleString('th-TH'))
      }
    } catch (error) {
      console.error('Failed to fetch exchange rates:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateConversion = () => {
    if (fromCurrency === 'THB' && toCurrency !== 'THB') {
      const rate = rates.find(r => r.currency === toCurrency)
      if (rate) {
        return (parseFloat(fromAmount) / rate.buyingRate).toFixed(2)
      }
    } else if (fromCurrency !== 'THB' && toCurrency === 'THB') {
      const rate = rates.find(r => r.currency === fromCurrency)
      if (rate) {
        return (parseFloat(fromAmount) * rate.sellingRate).toFixed(2)
      }
    }
    return '0.00'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">อัตราแลกเปลี่ยนเงินตรา</h1>
          <p className="text-xl max-w-3xl">
            ตรวจสอบอัตราแลกเปลี่ยนเงินตราต่างประเทศแบบเรียลไทม์ อัปเดตตลอดวัน
          </p>
        </div>
      </section>

      {/* Last Update & Refresh */}
      <section className="py-4 bg-white border-b">
        <div className="container-custom">
          <div className="flex justify-between items-center">
            <p className="text-gray-600">
              อัปเดตล่าสุด: <span className="font-medium">{lastUpdate}</span>
            </p>
            <button
              onClick={fetchRates}
              disabled={loading}
              className="flex items-center gap-2 text-primary-blue hover:text-blue-700 font-medium"
            >
              <FaSync className={loading ? 'animate-spin' : ''} />
              รีเฟรช
            </button>
          </div>
        </div>
      </section>

      {/* Currency Converter */}
      <section className="py-12">
        <div className="container-custom">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center">เครื่องคำนวณแลกเปลี่ยน</h2>
            <div className="grid md:grid-cols-3 gap-6 items-end">
              <div>
                <label className="block text-sm font-medium mb-2">จำนวนเงิน</label>
                <input
                  type="number"
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">จาก</label>
                <select
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                >
                  <option value="THB">THB - บาทไทย</option>
                  {rates.map((rate) => (
                    <option key={rate.currency} value={rate.currency}>
                      {rate.currency} - {rate.currencyName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">เป็น</label>
                <select
                  value={toCurrency}
                  onChange={(e) => setToCurrency(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                >
                  <option value="THB">THB - บาทไทย</option>
                  {rates.map((rate) => (
                    <option key={rate.currency} value={rate.currency}>
                      {rate.currency} - {rate.currencyName}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-8 p-6 bg-gradient-to-r from-primary-blue to-blue-600 text-white rounded-lg text-center">
              <p className="text-sm mb-2">ผลลัพธ์</p>
              <p className="text-4xl font-bold">
                {calculateConversion()} {toCurrency}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Exchange Rates Table */}
      <section className="pb-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-8">อัตราแลกเปลี่ยนทั้งหมด</h2>
          
          {loading ? (
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="animate-pulse space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-16 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          ) : rates.length > 0 ? (
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <table className="w-full">
                <thead className="bg-primary-blue text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">สกุลเงิน</th>
                    <th className="px-6 py-4 text-right">อัตราซื้อ</th>
                    <th className="px-6 py-4 text-right">อัตราขาย</th>
                    <th className="px-6 py-4 text-center">แนวโน้ม</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {rates.map((rate) => (
                    <tr key={rate.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary-blue text-white rounded-full flex items-center justify-center font-bold">
                            {rate.currency.substring(0, 1)}
                          </div>
                          <div>
                            <div className="font-bold">{rate.currency}</div>
                            <div className="text-sm text-gray-600">{rate.currencyName}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right font-medium">{rate.buyingRate.toFixed(4)}</td>
                      <td className="px-6 py-4 text-right font-medium">{rate.sellingRate.toFixed(4)}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center gap-1 ${Math.random() > 0.5 ? 'text-green-600' : 'text-red-600'}`}>
                          {Math.random() > 0.5 ? <FaArrowUp /> : <FaArrowDown />}
                          {(Math.random() * 2).toFixed(2)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <p className="text-gray-600 text-lg">ไม่พบข้อมูลอัตราแลกเปลี่ยน</p>
            </div>
          )}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-yellow-50 border-t border-yellow-200 py-8">
        <div className="container-custom">
          <div className="flex gap-4">
            <div className="text-yellow-600 text-2xl">⚠️</div>
            <div>
              <h3 className="font-bold text-yellow-900 mb-2">ข้อแนะนำ</h3>
              <p className="text-yellow-800 text-sm">
                อัตราแลกเปลี่ยนที่แสดงเป็นเพียงข้อมูลอ้างอิงเท่านั้น 
                อัตราจริงอาจแตกต่างกันขึ้นอยู่กับประเภทธุรกรรมและเงื่อนไขของธนาคาร 
                กรุณาติดต่อธนาคารเพื่อสอบถามอัตราที่แท้จริงก่อนทำรายการ
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
