# 🚀 EXIM Bank - คู่มือการติดตั้งและใช้งาน

## วิธีเริ่มต้นโปรเจค (Quick Start)

### 1️⃣ ติดตั้ง Dependencies

เปิด Terminal ที่ root folder (`c:\testh`) และรันคำสั่ง:

```powershell
# ติดตั้ง dependencies ทั้งหมด (root, backend, frontend)
npm install

# หรือติดตั้งแยกเป็นส่วนๆ
cd backend
npm install

cd ..\frontend
npm install
```

### 2️⃣ ตั้งค่า PostgreSQL Database

**ติดตั้ง PostgreSQL:**
- ดาวน์โหลดและติดตั้ง PostgreSQL จาก: https://www.postgresql.org/download/windows/
- หรือใช้ Docker: `docker run --name exim-postgres -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres`

**สร้าง Database:**
```powershell
# เข้า psql
psql -U postgres

# สร้าง database
CREATE DATABASE exim_bank;

# ออกจาก psql
\q
```

### 3️⃣ ตั้งค่า Environment Variables

**Backend (.env):**
```powershell
cd backend
copy .env.example .env
```

แก้ไขไฟล์ `backend\.env`:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/exim_bank?schema=public"
JWT_SECRET=my-super-secret-key-2026
CORS_ORIGIN=http://localhost:3000
```

**Frontend (.env.local):**
```powershell
cd ..\frontend
copy .env.local.example .env.local
```

แก้ไขไฟล์ `frontend\.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

### 4️⃣ Setup Database Schema และ Seed Data

```powershell
cd backend

# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# Seed ข้อมูลเริ่มต้น
npx ts-node prisma/seed.ts
```

### 5️⃣ เริ่มรัน Development Server

**วิธีที่ 1: รันทั้งหมดพร้อมกัน (แนะนำ)**
```powershell
# จาก root folder (c:\testh)
npm run dev
```

**วิธีที่ 2: รันแยกกัน**

Terminal 1 - Backend:
```powershell
cd backend
npm run dev
# Server: http://localhost:5000
```

Terminal 2 - Frontend:
```powershell
cd frontend
npm run dev
# Website: http://localhost:3000
```

### 6️⃣ เข้าใช้งานเว็บไซต์

เปิดเบราว์เซอร์และไปที่:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api/v1
- **Health Check**: http://localhost:5000/health
- **Prisma Studio** (Database GUI): `npx prisma studio` (จาก backend folder)

---

## 🔑 Login Credentials (หลัง Seed)

### Admin Account
- **Email**: admin@exim.go.th
- **Password**: Admin@12345
- **Role**: ADMIN

---

## 📁 โครงสร้างไฟล์สำคัญ

```
c:\testh\
│
├── backend/                      # Backend API Server
│   ├── prisma/
│   │   ├── schema.prisma        # Database Schema
│   │   └── seed.ts              # ข้อมูลเริ่มต้น
│   ├── src/
│   │   ├── controllers/         # Business Logic
│   │   ├── routes/              # API Routes
│   │   ├── middlewares/         # Auth, Error Handler
│   │   ├── utils/               # JWT, Logger
│   │   └── index.ts            # Main Server File
│   ├── .env                     # Environment Variables
│   └── package.json
│
├── frontend/                    # Frontend Next.js App
│   ├── app/
│   │   ├── page.tsx            # Homepage
│   │   ├── layout.tsx          # Root Layout
│   │   └── globals.css         # Global Styles
│   ├── components/
│   │   ├── layout/             # Header, Footer
│   │   └── home/               # Homepage Components
│   ├── lib/
│   │   └── axios.ts            # API Client
│   ├── store/
│   │   └── authStore.ts        # Auth State Management
│   ├── .env.local              # Frontend Environment
│   └── package.json
│
├── README.md                    # Documentation
├── SETUP.md                     # This File
└── package.json                 # Root Workspace Config
```

---

## 🔧 คำสั่งที่ใช้บ่อย

### Backend Commands
```powershell
cd backend

# Development
npm run dev                    # รัน dev server (hot reload)
npm run build                  # Build production
npm start                      # รัน production server

# Database
npx prisma generate           # Generate Prisma Client
npx prisma migrate dev        # Run migrations
npx prisma studio             # เปิด Database GUI
npx prisma db push            # Push schema โดยไม่สร้าง migration
npx ts-node prisma/seed.ts    # Seed ข้อมูลใหม่
```

### Frontend Commands
```powershell
cd frontend

# Development
npm run dev                   # รัน dev server
npm run build                 # Build production
npm start                     # รัน production build
npm run lint                  # Check code quality
```

---

## 🧪 ทดสอบ API

### ด้วย curl
```powershell
# Health Check
curl http://localhost:5000/health

# Register User
curl -X POST http://localhost:5000/api/v1/auth/register `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"user@example.com\",\"username\":\"testuser\",\"password\":\"password123\"}'

# Login
curl -X POST http://localhost:5000/api/v1/auth/login `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"admin@exim.go.th\",\"password\":\"Admin@12345\"}'

# Get Products
curl http://localhost:5000/api/v1/products

# Get Exchange Rates
curl http://localhost:5000/api/v1/exchange-rates/current
```

### ด้วย Postman
1. Import Collection จาก: https://www.postman.com/
2. ตั้งค่า Environment Variable: `BASE_URL = http://localhost:5000/api/v1`
3. ทดสอบ API endpoints

---

## 🎨 Customize Theme

แก้ไขไฟล์ `frontend\tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        blue: '#003DA5',   // สีน้ำเงินหลัก
        red: '#D4202A',    // สีแดงหลัก
      },
    },
  },
}
```

---

## 🐛 การแก้ปัญหาที่พบบ่อย

### 1. Database Connection Error
```
Error: Can't reach database server at `localhost:5432`
```
**แก้ไข:**
- ตรวจสอบว่า PostgreSQL รันอยู่: `pg_ctl status`
- เช็ค DATABASE_URL ในไฟล์ `.env`
- ทดสอบเชื่อมต่อ: `psql -U postgres -d exim_bank`

### 2. Port Already in Use
```
Error: Port 5000 is already in use
```
**แก้ไข:**
- เปลี่ยน PORT ในไฟล์ `backend\.env`
- หรือหา process ที่ใช้ port: `netstat -ano | findstr :5000`
- Kill process: `taskkill /PID <PID> /F`

### 3. Prisma Client Error
```
Error: @prisma/client did not initialize yet
```
**แก้ไข:**
```powershell
cd backend
npx prisma generate
```

### 4. Module Not Found
```
Error: Cannot find module 'xxx'
```
**แก้ไข:**
```powershell
# Delete node_modules และ install ใหม่
rm -r node_modules
npm install
```

---

## 📦 Production Deployment

### Build Backend
```powershell
cd backend
npm run build
# Files จะอยู่ใน backend/dist/
```

### Build Frontend
```powershell
cd frontend
npm run build
# Files จะอยู่ใน frontend/.next/
```

### Environment Variables (Production)
ตั้งค่าตัวแปรเหล่านี้บน Server:
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Random secure string
- `JWT_REFRESH_SECRET` - Random secure string
- `CORS_ORIGIN` - Frontend URL
- `NODE_ENV=production`

---

## 📚 เอกสารเพิ่มเติม

- [Express.js Documentation](https://expressjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

---

## 💡 Tips

1. **Prisma Studio**: ใช้ `npx prisma studio` เพื่อดูและแก้ไขข้อมูลใน Database แบบ GUI
2. **Hot Reload**: ทั้ง Backend (nodemon) และ Frontend (Next.js) รองรับ hot reload
3. **Type Safety**: ใช้ TypeScript ทั้งโปรเจค พิมพ์ `npx tsc --noEmit` เพื่อเช็ค type errors
4. **Database Changes**: หลังแก้ schema.prisma ต้องรัน `npx prisma migrate dev` ทุกครั้ง

---

## ❓ ต้องการความช่วยเหลือ?

- เปิด Issue ใน GitHub Repository
- ติดต่อ Development Team
- อ่านเอกสารใน `README.md`

---

**Happy Coding! 🚀**
