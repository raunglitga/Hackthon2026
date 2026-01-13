export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">เกี่ยวกับ EXIM Bank</h1>
          <p className="text-xl md:text-2xl max-w-3xl">
            ธนาคารเพื่อการส่งออกและนำเข้าแห่งประเทศไทย สถาบันการเงินเฉพาะกิจเพื่อสนับสนุนผู้ส่งออกไทย
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-3xl font-bold text-primary-blue mb-4">พันธกิจ</h2>
              <ul className="space-y-3 text-gray-700">
                <li>• สนับสนุนผู้ส่งออกและผู้ประกอบการการค้าระหว่างประเทศ</li>
                <li>• ส่งเสริมสินค้าและบริการไทยสู่ตลาดโลก</li>
                <li>• จัดหาแหล่งเงินทุนที่มีความสามารถในการแข่งขัน</li>
                <li>• ส่งเสริมการเติบโตทางเศรษฐกิจผ่านการขยายการส่งออก</li>
                <li>• สนับสนุนนโยบายการค้าของรัฐบาล</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-3xl font-bold text-primary-blue mb-4">วิสัยทัศน์</h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                เป็นสถาบันการเงินชั้นนำในการสนับสนุนการส่งออกและการค้าระหว่างประเทศ 
                ที่เป็น Export Co-pilot เคียงข้างผู้ประกอบการไทยในการขยายธุรกิจสู่ตลาดโลก 
                ด้วยบริการที่มีคุณภาพและนวัตกรรมที่ทันสมัย
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our History */}
      <section className="bg-white py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center text-primary-blue mb-12">ประวัติความเป็นมา</h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="border-l-4 border-primary-blue pl-6">
                <h3 className="text-xl font-bold mb-2">ก่อตั้งธนาคาร</h3>
                <p className="text-gray-600">
                  จัดตั้งขึ้นโดยรัฐบาลไทยเพื่อเป็นสถาบันการเงินเฉพาะกิจ 
                  ที่มุ่งเน้นสนับสนุนผู้ส่งออกและผู้ประกอบการไทย
                </p>
              </div>
              <div className="border-l-4 border-primary-blue pl-6">
                <h3 className="text-xl font-bold mb-2">พัฒนาบริการ</h3>
                <p className="text-gray-600">
                  ขยายผลิตภัณฑ์และบริการเพื่อตอบสนองความต้องการของผู้ประกอบการ 
                  ทั้งในด้านสินเชื่อ การค้ำประกัน และการประกันความเสี่ยง
                </p>
              </div>
              <div className="border-l-4 border-primary-blue pl-6">
                <h3 className="text-xl font-bold mb-2">นวัตกรรมดิจิทัล</h3>
                <p className="text-gray-600">
                  พัฒนาแพลตฟอร์ม MY EXIM และ TERAK เพื่อให้บริการออนไลน์ที่สะดวกและรวดเร็ว
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center text-primary-blue mb-12">ค่านิยมองค์กร</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: 'มืออาชีพ', desc: 'ทำงานด้วยความเป็นมืออาชีพ' },
              { title: 'โปร่งใส', desc: 'ดำเนินงานด้วยความโปร่งใส' },
              { title: 'นวัตกรรม', desc: 'พัฒนานวัตกรรมอย่างต่อเนื่อง' },
              { title: 'ใส่ใจลูกค้า', desc: 'มุ่งเน้นความพึงพอใจของลูกค้า' },
            ].map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="w-16 h-16 bg-primary-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
