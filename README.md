# EXIM Bank Thailand - Export-Import Bank Website

เว็บไซต์ธนาคารเพื่อการส่งออกและนำเข้าแห่งประเทศไทย พัฒนาด้วย Node.js, Express, Next.js และ PostgreSQL

## 📋 คุณสมบัติหลัก

### 🎯 ระบบหลัก
- ✅ ระบบจัดการเนื้อหา (CMS) แบบ Multi-language (ไทย/อังกฤษ)
- ✅ ระบบ Authentication & Authorization (JWT)
- ✅ ระบบสมัครสินเชื่อออนไลน์พร้อม Workflow
- ✅ ระบบแสดงอัตราแลกเปลี่ยนแบบ Real-time
- ✅ ศูนย์ข่าวสารและบทความ
- ✅ CEO Talk Video Gallery (YouTube Integration)
- ✅ ระบบจัดการเอกสารและดาวน์โหลด
- ✅ ระบบติดต่อและ Inquiry Management
- ✅ Calendar & Events System
- ✅ Admin Panel สำหรับจัดการทุกอย่าง

### 🏗️ สถาปัตยกรรม

```
exim-bank-thailand/
├── backend/                # Express + TypeScript Backend
│   ├── prisma/            # Database Schema (PostgreSQL)
│   ├── src/
│   │   ├── controllers/   # Business Logic
│   │   ├── routes/        # API Routes
│   │   ├── middlewares/   # Auth, Validation, Error Handler
│   │   └── utils/         # JWT, Logger, Helpers
│   └── package.json
│
├── frontend/              # Next.js 14 + TypeScript Frontend
│   ├── app/              # App Router (Pages)
│   ├── components/       # React Components
│   ├── lib/             # Axios Config, Utils
│   ├── store/           # Zustand State Management
│   └── package.json
│
└── package.json          # Root Workspace Config
```

## 🚀 เทคโนโลยีที่ใช้

### Backend
- **Framework**: Express.js + TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: JWT + bcryptjs
- **Cache**: Redis (Optional)
- **Validation**: express-validator
- **Security**: Helmet, CORS, Rate Limiting
- **File Upload**: express-fileupload
- **Logging**: Winston + Morgan

### Frontend
- **Framework**: Next.js 14 (App Router)
- **UI**: TailwindCSS + React Icons
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Forms**: React Hook Form
- **Notifications**: React Toastify
- **Font**: Google Fonts (Sarabun - Thai)

## 📦 การติดตั้ง

### ข้อกำหนดระบบ
- Node.js >= 18.0.0
- PostgreSQL >= 14
- npm >= 9.0.0

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd exim-bank-thailand
```

### 2. ติดตั้ง Dependencies
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. ตั้งค่า Database

**สร้าง PostgreSQL Database:**
```bash
createdb exim_bank
```

**ตั้งค่า Backend Environment:**
```bash
cd backend
cp .env.example .env
```

แก้ไขไฟล์ `.env`:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/exim_bank?schema=public"
JWT_SECRET=your-super-secret-key-change-this
CORS_ORIGIN=http://localhost:3000
```

**Run Database Migrations:**
```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
```

### 4. ตั้งค่า Frontend Environment
```bash
cd frontend
cp .env.local.example .env.local
```

แก้ไขไฟล์ `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

### 5. เริ่มต้นใช้งาน

**แบบ Development (รัน Backend + Frontend พร้อมกัน):**
```bash
# จาก root directory
npm run dev
```

**หรือรันแยกกัน:**

**Backend:**
```bash
cd backend
npm run dev
# Server จะทำงานที่ http://localhost:5000
```

**Frontend:**
```bash
cd frontend
npm run dev
# Website จะทำงานที่ http://localhost:3000
```

## 📚 API Endpoints

### Authentication
```
POST   /api/v1/auth/register       - ลงทะเบียนผู้ใช้ใหม่
POST   /api/v1/auth/login          - เข้าสู่ระบบ
POST   /api/v1/auth/refresh        - Refresh Access Token
POST   /api/v1/auth/logout         - ออกจากระบบ
```

### Products & Services
```
GET    /api/v1/products            - รายการสินค้าทั้งหมด
GET    /api/v1/products/featured   - สินค้าแนะนำ
GET    /api/v1/products/:slug      - รายละเอียดสินค้า
GET    /api/v1/products/categories - หมวดหมู่สินค้า
```

### Articles & News
```
GET    /api/v1/articles            - รายการบทความ
GET    /api/v1/articles/featured   - บทความแนะนำ
GET    /api/v1/articles/:slug      - รายละเอียดบทความ
```

### Loan Applications
```
GET    /api/v1/applications        - รายการคำขอของผู้ใช้
POST   /api/v1/applications        - สร้างคำขอสินเชื่อ
GET    /api/v1/applications/:id    - รายละเอียดคำขอ
PUT    /api/v1/applications/:id    - อัพเดทคำขอ
DELETE /api/v1/applications/:id    - ลบคำขอ (Draft เท่านั้น)
```

### Exchange Rates
```
GET    /api/v1/exchange-rates/current     - อัตราแลกเปลี่ยนปัจจุบัน
GET    /api/v1/exchange-rates/calculate   - คำนวณแลกเปลี่ยน
GET    /api/v1/exchange-rates/historical  - ประวัติอัตราแลกเปลี่ยน
```

### CEO Talks
```
GET    /api/v1/ceo-talks           - รายการ CEO Talks
GET    /api/v1/ceo-talks/featured  - Featured CEO Talks
GET    /api/v1/ceo-talks/:slug     - รายละเอียด
```

### Contact & Inquiries
```
POST   /api/v1/contact             - ส่งข้อความติดต่อ
GET    /api/v1/contact             - ดูข้อความของตัวเอง (Auth)
```

### Documents
```
GET    /api/v1/documents           - รายการเอกสาร
GET    /api/v1/documents/:id       - รายละเอียดเอกสาร
GET    /api/v1/documents/:id/download - ดาวน์โหลดเอกสาร
POST   /api/v1/documents           - อัพโหลดเอกสาร (Auth)
```

### Events
```
GET    /api/v1/events              - รายการกิจกรรม
GET    /api/v1/events/upcoming     - กิจกรรมที่กำลังจะมาถึง
GET    /api/v1/events/:slug        - รายละเอียดกิจกรรม
```

### Admin (ต้อง Auth + Role: ADMIN/EDITOR/APPROVER)
```
GET    /api/v1/admin/dashboard     - Dashboard สรุปข้อมูล
GET    /api/v1/admin/users         - จัดการผู้ใช้
GET    /api/v1/admin/applications  - จัดการคำขอสินเชื่อทั้งหมด
```

## 🗄️ Database Schema

### ตารางหลัก
- **users** - ข้อมูลผู้ใช้งาน
- **companies** - ข้อมูลบริษัท
- **products** - สินค้าและบริการ
- **product_categories** - หมวดหมู่สินค้า
- **loan_applications** - คำขอสินเชื่อ
- **exchange_rates** - อัตราแลกเปลี่ยน
- **articles** - บทความและข่าวสาร
- **article_categories** - หมวดหมู่บทความ
- **ceo_talks** - CEO Talk Videos
- **documents** - เอกสารและไฟล์ดาวน์โหลด
- **contact_inquiries** - ข้อความติดต่อ
- **events** - กิจกรรมและอีเวนต์
- **site_settings** - การตั้งค่าเว็บไซต์

## 👤 User Roles

- **USER** - ผู้ใช้ทั่วไป (สมัครสินเชื่อ, ดูข้อมูล)
- **VIEWER** - ดูข้อมูลเท่านั้น
- **EDITOR** - จัดการเนื้อหา (บทความ, สินค้า)
- **APPROVER** - อนุมัติคำขอสินเชื่อ
- **ADMIN** - สิทธิ์เต็มทุกอย่าง

## 🔒 Security Features

- JWT Authentication with Refresh Tokens
- Password Hashing (bcryptjs)
- Rate Limiting
- CORS Protection
- Helmet Security Headers
- Input Validation
- SQL Injection Protection (Prisma ORM)
- File Upload Validation
- Role-Based Access Control (RBAC)

## 📱 หน้าเว็บหลัก

### Public Pages
- `/` - หน้าแรก
- `/about` - เกี่ยวกับเรา
- `/products` - ผลิตภัณฑ์และบริการ
- `/products/[slug]` - รายละเอียดสินค้า
- `/news` - ข่าวสาร
- `/news/[slug]` - รายละเอียดข่าว
- `/ceo-talk` - CEO Talk
- `/ceo-talk/[slug]` - ดู CEO Talk
- `/exchange-rates` - อัตราแลกเปลี่ยน
- `/knowledge` - ศูนย์ความรู้
- `/events` - กิจกรรม
- `/contact` - ติดต่อเรา
- `/login` - เข้าสู่ระบบ
- `/register` - ลงทะเบียน

### Protected Pages (ต้อง Login)
- `/dashboard` - MY EXIM Portal
- `/dashboard/applications` - คำขอสินเชื่อของฉัน
- `/dashboard/profile` - โปรไฟล์
- `/apply` - สมัครสินเชื่อ

### Admin Pages (ADMIN only)
- `/admin` - Admin Dashboard
- `/admin/users` - จัดการผู้ใช้
- `/admin/products` - จัดการสินค้า
- `/admin/articles` - จัดการบทความ
- `/admin/applications` - จัดการคำขอสินเชื่อ
- `/admin/settings` - ตั้งค่าระบบ

## 🧪 การทดสอบ

### สร้าง Admin Account แรก
```bash
cd backend
npx ts-node scripts/create-admin.ts
```

### Test API ด้วย curl
```bash
# Register
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","username":"testuser","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get Products
curl http://localhost:5000/api/v1/products

# Get Exchange Rates
curl http://localhost:5000/api/v1/exchange-rates/current
```

## 🏗️ Production Build

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm start
```

## 🔧 การพัฒนาต่อ

### เพิ่มตาราง Database ใหม่
1. แก้ไขไฟล์ `backend/prisma/schema.prisma`
2. รัน `npx prisma migrate dev --name add_new_table`
3. รัน `npx prisma generate`

### เพิ่ม API Endpoint ใหม่
1. สร้าง Controller ใน `backend/src/controllers/`
2. สร้าง Route ใน `backend/src/routes/`
3. เพิ่ม Route ใน `backend/src/index.ts`

### เพิ่มหน้าใหม่ (Frontend)
1. สร้างไฟล์ใน `frontend/app/[page-name]/page.tsx`
2. สร้าง Component ใน `frontend/components/`
3. เพิ่มลิงก์ใน Navigation

## 📧 ติดต่อ & สนับสนุน

- **Email**: dev@exim.go.th
- **Website**: https://www.exim.go.th
- **GitHub Issues**: [Report Issues](https://github.com/your-repo/issues)

## 📄 License

Copyright © 2026 EXIM Bank Thailand. All rights reserved.

---

**พัฒนาโดย**: EXIM Bank Thailand Development Team
**เวอร์ชัน**: 1.0.0
**อัพเดทล่าสุด**: มกราคม 2026
