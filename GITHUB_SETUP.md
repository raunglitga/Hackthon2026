# วิธีอัปโหลดโปรเจคขึ้น GitHub (Private Repository)

## ขั้นตอนที่ 1: สร้าง Repository บน GitHub

1. เปิดเว็บเบราว์เซอร์ไปที่ https://github.com/new
2. ตั้งค่า Repository:
   - **Repository name**: `exim-bank-app` (หรือชื่ออื่นที่คุณต้องการ)
   - **Description**: `EXIM Bank - Export-Import Bank of Thailand Full-Stack Application`
   - **Visibility**: เลือก **Private** ⭐ (สำคัญ!)
   - **ไม่ต้องเลือก** Initialize with README, .gitignore, หรือ license (เพราะเรามีอยู่แล้ว)
3. กดปุ่ม **Create repository**

## ขั้นตอนที่ 2: Push โค้ดขึ้น GitHub

หลังจากสร้าง repository แล้ว GitHub จะแสดงคำสั่งให้ คัดลอกและรันคำสั่งนี้ใน PowerShell:

```powershell
# เปลี่ยน YOUR_USERNAME เป็นชื่อผู้ใช้ GitHub ของคุณ
git remote add origin https://github.com/YOUR_USERNAME/exim-bank-app.git
git branch -M main
git push -u origin main
```

### ตัวอย่าง:
ถ้าชื่อผู้ใช้ของคุณคือ `john-dev`:
```powershell
git remote add origin https://github.com/john-dev/exim-bank-app.git
git branch -M main
git push -u origin main
```

## ขั้นตอนที่ 3: ใส่ Password หรือ Personal Access Token

เมื่อรันคำสั่ง `git push` GitHub จะถาม username และ password:
- **Username**: ชื่อผู้ใช้ GitHub ของคุณ
- **Password**: ใช้ **Personal Access Token** (ไม่ใช่รหัสผ่านปกติ)

### สร้าง Personal Access Token:
1. ไปที่ https://github.com/settings/tokens
2. คลิก **Generate new token** → **Generate new token (classic)**
3. ตั้งชื่อ Token: `EXIM Bank App`
4. เลือก Expiration: `90 days` หรือ `No expiration`
5. เลือก Scopes: ติ๊ก `repo` (Full control of private repositories)
6. กดปุ่ม **Generate token**
7. **คัดลอก token ทันที** (จะไม่แสดงอีก!)
8. ใช้ token นี้แทน password เมื่อ git push

## ขั้นตอนที่ 4: ตรวจสอบ Repository

1. ไปที่ URL repository ของคุณ: `https://github.com/YOUR_USERNAME/exim-bank-app`
2. ตรวจสอบว่า:
   - ✅ Repository เป็น **Private** (มีป้าย Private ข้างชื่อ)
   - ✅ ไฟล์ทั้งหมดอัปโหลดครบ
   - ✅ มี README.md แสดงผล

## การแชร์ Repository แบบ Private

เนื่องจากเป็น Private repository คนอื่นจะเข้าไม่ได้ จนกว่าคุณจะเพิ่มสิทธิ์ให้:

### วิธีที่ 1: เพิ่มผู้ใช้เฉพาะ (Collaborators)
1. ไปที่ Repository → **Settings** → **Collaborators**
2. คลิก **Add people**
3. ใส่ username หรืออีเมล GitHub ของคนที่ต้องการให้เข้าถึง
4. เลือกสิทธิ์: **Read** (ดูอย่างเดียว) หรือ **Write** (แก้ไขได้)

### วิธีที่ 2: แชร์ลิงก์ (ต้องมี GitHub account)
- ส่งลิงก์ให้: `https://github.com/YOUR_USERNAME/exim-bank-app`
- คนที่ได้รับลิงก์ต้อง:
  1. มี GitHub account
  2. ได้รับสิทธิ์ Collaborator จากคุณแล้ว

### วิธีที่ 3: Clone/Download (สำหรับผู้ที่มีสิทธิ์)
```powershell
# Clone repository
git clone https://github.com/YOUR_USERNAME/exim-bank-app.git

# หรือดาวน์โหลดเป็น ZIP
# ไปที่ Repository → Code → Download ZIP
```

## คำสั่ง Git พื้นฐานสำหรับอนาคต

```powershell
# ดูสถานะไฟล์ที่เปลี่ยนแปลง
git status

# เพิ่มไฟล์ทั้งหมด
git add .

# Commit การเปลี่ยนแปลง
git commit -m "คำอธิบายการเปลี่ยนแปลง"

# Push ขึ้น GitHub
git push

# ดึงการเปลี่ยนแปลงล่าสุดจาก GitHub
git pull
```

## หมายเหตุสำคัญ

⚠️ **อย่าลืม**:
- ไฟล์ `.env` และ `.env.local` **ไม่ถูก commit** (อยู่ใน .gitignore แล้ว)
- Personal Access Token เก็บไว้ให้ปลอดภัย
- ตรวจสอบว่า Repository เป็น **Private** เสมอ

✅ **ข้อมูลที่ปลอดภัยใน GitHub**:
- โค้ดทั้งหมด
- ไฟล์ตัวอย่าง (.env.example)
- เอกสารประกอบ (README.md, SETUP.md)
- GitHub Copilot Instructions

❌ **ข้อมูลที่ไม่อยู่ใน GitHub** (ถูก .gitignore แล้ว):
- node_modules/
- .env (ข้อมูลลับ)
- .next/ (build cache)
- logs/ (log files)
- uploads/ (ไฟล์อัปโหลด)

## ถ้ามีปัญหา

### ปัญหา: Authentication failed
**แก้ไข**: ใช้ Personal Access Token แทน password ธรรมดา

### ปัญหา: Repository already exists
**แก้ไข**: 
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/NEW-REPO-NAME.git
git push -u origin main
```

### ปัญหา: Permission denied
**แก้ไข**: ตรวจสอบว่าใช้ username และ token ที่ถูกต้อง

---

## ขั้นตอนสำหรับคนที่จะ Clone ไปใช้

หลังจากคุณแชร์ repository และเพิ่มสิทธิ์ให้แล้ว:

```powershell
# 1. Clone repository
git clone https://github.com/YOUR_USERNAME/exim-bank-app.git
cd exim-bank-app

# 2. ติดตั้ง dependencies
npm install

# 3. สร้างไฟล์ .env สำหรับ backend
cd backend
cp .env.example .env
# แก้ไขไฟล์ .env ให้ตรงกับ environment

# 4. สร้างไฟล์ .env.local สำหรับ frontend
cd ../frontend
cp .env.local.example .env.local
# แก้ไขไฟล์ .env.local

# 5. Setup database
cd ../backend
npx prisma migrate dev
npx prisma db seed

# 6. รันโปรเจค
cd ..
npm run dev
```

**หมายเหตุ**: ผู้ที่ clone ต้องตั้งค่า database และ environment variables เองตามไฟล์ตัวอย่าง
