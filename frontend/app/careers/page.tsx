export default function CareersPage() {
  const positions = [
    {
      title: 'เจ้าหน้าที่สินเชื่อ (Credit Officer)',
      department: 'สินเชื่อและการตลาด',
      location: 'กรุงเทพมหานคร',
      type: 'Full-time',
      level: 'Middle',
    },
    {
      title: 'นักวิเคราะห์ความเสี่ยง (Risk Analyst)',
      department: 'บริหารความเสี่ยง',
      location: 'กรุงเทพมหานคร',
      type: 'Full-time',
      level: 'Entry',
    },
    {
      title: 'นักพัฒนาระบบ (Software Developer)',
      department: 'เทคโนโลยีสารสนเทศ',
      location: 'กรุงเทพมหานคร',
      type: 'Full-time',
      level: 'Middle-Senior',
    },
    {
      title: 'เจ้าหน้าที่ลูกค้าสัมพันธ์',
      department: 'บริการลูกค้า',
      location: 'กรุงเทพมหานคร',
      type: 'Full-time',
      level: 'Entry',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">ร่วมงานกับเรา</h1>
          <p className="text-xl md:text-2xl max-w-3xl">
            มาเป็นส่วนหนึ่งของทีมที่ช่วยผู้ประกอบการไทยส่งออกสู่ตลาดโลก
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">ทำไมต้อง EXIM Bank</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: '🎯', title: 'พันธกิจที่มีความหมาย', desc: 'ช่วยเหลือผู้ประกอบการไทย' },
              { icon: '📈', title: 'พัฒนาอาชีพ', desc: 'โอกาสเติบโตและเรียนรู้' },
              { icon: '💰', title: 'สวัสดิการดี', desc: 'สวัสดิการครบครันแบบรัฐวิสาหกิจ' },
              { icon: '🤝', title: 'ทีมงานที่ดี', desc: 'บรรยากาศการทำงานที่เป็นกันเอง' },
            ].map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-12">ตำแหน่งงานที่เปิดรับสมัคร</h2>
          <div className="space-y-6">
            {positions.map((position, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-primary-blue mb-2">{position.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <span>📁 {position.department}</span>
                      <span>📍 {position.location}</span>
                      <span>⏰ {position.type}</span>
                      <span>📊 {position.level}</span>
                    </div>
                  </div>
                  <button className="btn-primary whitespace-nowrap">
                    ดูรายละเอียด
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">สวัสดิการและสิทธิประโยชน์</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { title: 'เงินเดือนและโบนัส', items: ['เงินเดือนตามโครงสร้างรัฐวิสาหกิจ', 'โบนัสประจำปี', 'เงินรางวัลผลงาน'] },
              { title: 'สุขภาพและประกัน', items: ['ประกันสุขภาพกลุ่ม', 'กองทุนสำรองเลี้ยงชีพ', 'ตรวจสุขภาพประจำปี'] },
              { title: 'การพัฒนา', items: ['โปรแกรมฝึกอบรม', 'สนับสนุนการศึกษาต่อ', 'ทุนการศึกษาบุตร'] },
            ].map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-primary-blue mb-4">{benefit.title}</h3>
                <ul className="space-y-2">
                  {benefit.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-green-500 mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">ขั้นตอนการสมัครงาน</h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-blue"></div>
              
              {[
                { step: 1, title: 'ส่งใบสมัคร', desc: 'กรอกใบสมัครและส่งเอกสารผ่านระบบออนไลน์' },
                { step: 2, title: 'คัดเลือกเบื้องต้น', desc: 'ทีมงานจะพิจารณาคุณสมบัติและประวัติ' },
                { step: 3, title: 'สัมภาษณ์', desc: 'สัมภาษณ์กับผู้จัดการและทีมงาน' },
                { step: 4, title: 'ตรวจสอบข้อมูล', desc: 'ตรวจสอบประวัติและเอกสาร' },
                { step: 5, title: 'รับสมัคร', desc: 'ยินดีต้อนรับสู่ทีม EXIM Bank!' },
              ].map((item, index) => (
                <div key={index} className="relative pl-20 pb-12 last:pb-0">
                  <div className="absolute left-0 w-16 h-16 bg-primary-blue text-white rounded-full flex items-center justify-center text-2xl font-bold">
                    {item.step}
                  </div>
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">พร้อมที่จะเป็นส่วนหนึ่งของเราแล้วหรือยัง?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            สำรวจตำแหน่งงานที่เปิดรับสมัครและส่งใบสมัครของคุณวันนี้
          </p>
          <div className="flex gap-4 justify-center">
            <button className="btn-primary bg-white text-primary-blue hover:bg-gray-100">
              ดูตำแหน่งงาน
            </button>
            <button className="btn-primary bg-transparent border-2 border-white hover:bg-white hover:text-primary-blue">
              ส่งใบสมัครแบบทั่วไป
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
