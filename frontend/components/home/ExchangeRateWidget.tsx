'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import { FaExchangeAlt, FaArrowRight } from 'react-icons/fa'

interface ExchangeRate {
  currencyCode: string
  currencyName: string
  buyRate: string
  sellRate: string
  midRate?: string
}

export default function ExchangeRateWidget() {
  const [rates, setRates] = useState<ExchangeRate[]>([])
  const [loading, setLoading] = useState(true)
  const [amount, setAmount] = useState('1')
  const [fromCurrency, setFromCurrency] = useState('USD')
  const [toCurrency, setToCurrency] = useState('THB')
  const [result, setResult] = useState<number | null>(null)

  useEffect(() => {
    fetchRates()
  }, [])

  const fetchRates = async () => {
    try {
      const response = await api.get('/exchange-rates/current')
      setRates(response.data.rates || [])
    } catch (error) {
      console.error('Error fetching rates:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCalculate = async () => {
    try {
      const response = await api.get('/exchange-rates/calculate', {
        params: { from: fromCurrency, to: toCurrency, amount }
      })
      setResult(parseFloat(response.data.result))
    } catch (error) {
      console.error('Error calculating:', error)
    }
  }

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">อัตราแลกเปลี่ยนเงินตราต่างประเทศ</h2>
          <p className="section-subtitle">อัตราแลกเปลี่ยนล่าสุด อัพเดททุกวัน</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Exchange Rates Table */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FaExchangeAlt className="text-blue-600" />
              อัตราแลกเปลี่ยนวันนี้
            </h3>
            {loading ? (
              <p className="text-center py-8">กำลังโหลด...</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-2">สกุลเงิน</th>
                      <th className="text-right py-3 px-2">ซื้อ</th>
                      <th className="text-right py-3 px-2">ขาย</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rates.slice(0, 5).map((rate) => (
                      <tr key={rate.currencyCode} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-2">
                          <div className="font-semibold">{rate.currencyCode}</div>
                          <div className="text-sm text-gray-600">{rate.currencyName}</div>
                        </td>
                        <td className="text-right py-3 px-2 text-green-600 font-semibold">
                          {parseFloat(rate.buyRate).toFixed(2)}
                        </td>
                        <td className="text-right py-3 px-2 text-red-600 font-semibold">
                          {parseFloat(rate.sellRate).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <div className="mt-4">
              <a href="/exchange-rates" className="text-blue-600 font-semibold hover:underline flex items-center gap-2">
                ดูอัตราแลกเปลี่ยนทั้งหมด <FaArrowRight />
              </a>
            </div>
          </div>

          {/* Currency Calculator */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">เครื่องคิดเลขแลกเปลี่ยนเงิน</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">จำนวนเงิน</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="input-field"
                  placeholder="จำนวนเงิน"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">จาก</label>
                  <select
                    value={fromCurrency}
                    onChange={(e) => setFromCurrency(e.target.value)}
                    className="input-field"
                  >
                    <option value="THB">THB - บาทไทย</option>
                    {rates.map((rate) => (
                      <option key={rate.currencyCode} value={rate.currencyCode}>
                        {rate.currencyCode} - {rate.currencyName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">เป็น</label>
                  <select
                    value={toCurrency}
                    onChange={(e) => setToCurrency(e.target.value)}
                    className="input-field"
                  >
                    <option value="THB">THB - บาทไทย</option>
                    {rates.map((rate) => (
                      <option key={rate.currencyCode} value={rate.currencyCode}>
                        {rate.currencyCode} - {rate.currencyName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleCalculate}
                className="w-full btn-primary"
              >
                คำนวณ
              </button>

              {result !== null && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                  <div className="text-sm text-gray-600 mb-1">ผลลัพธ์</div>
                  <div className="text-3xl font-bold text-blue-600">
                    {result.toFixed(2)} {toCurrency}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
