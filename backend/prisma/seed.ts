import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function seedDatabase() {
  console.log('🌱 Starting database seeding...');

  // Create Admin User
  const adminPassword = await bcrypt.hash('Admin@12345', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@exim.go.th' },
    update: {},
    create: {
      email: 'admin@exim.go.th',
      username: 'admin',
      passwordHash: adminPassword,
      firstName: 'Admin',
      lastName: 'EXIM',
      role: 'ADMIN',
      isActive: true,
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create Product Categories
  const categories = [
    {
      name: 'สินเชื่อส่งออก',
      nameEn: 'Export Credit',
      slug: 'export-credit',
      description: 'สินเชื่อเพื่อสนับสนุนการส่งออก',
      icon: '📦',
      sortOrder: 1,
    },
    {
      name: 'สินเชื่อโครงการ',
      nameEn: 'Project Finance',
      slug: 'project-finance',
      description: 'สินเชื่อสำหรับโครงการขนาดใหญ่',
      icon: '🏗️',
      sortOrder: 2,
    },
    {
      name: 'สินเชื่อ SME',
      nameEn: 'SME Loans',
      slug: 'sme-loans',
      description: 'สินเชื่อสำหรับ SME',
      icon: '🏢',
      sortOrder: 3,
    },
  ];

  for (const cat of categories) {
    await prisma.productCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }
  console.log('✅ Product categories created');

  // Create Sample Products
  const exportCreditCategory = await prisma.productCategory.findUnique({
    where: { slug: 'export-credit' },
  });

  if (exportCreditCategory) {
    await prisma.product.upsert({
      where: { slug: 'pre-shipment-credit' },
      update: {},
      create: {
        categoryId: exportCreditCategory.id,
        name: 'สินเชื่อก่อนส่งออก',
        nameEn: 'Pre-shipment Credit',
        slug: 'pre-shipment-credit',
        description: 'สินเชื่อสำหรับผู้ส่งออกเพื่อใช้ในการผลิตและจัดหาสินค้าก่อนการส่งออก',
        descriptionEn: 'Credit for exporters to produce and procure goods before shipment',
        interestRate: 'เริ่มต้น 3.5% ต่อปี',
        isFeatured: true,
        isActive: true,
        sortOrder: 1,
      },
    });
  }
  console.log('✅ Sample products created');

  // Create Article Categories
  const articleCategories = [
    { name: 'ข่าวสาร', nameEn: 'News', slug: 'news', sortOrder: 1 },
    { name: 'บทความ', nameEn: 'Articles', slug: 'articles', sortOrder: 2 },
    { name: 'กิจกรรม', nameEn: 'Events', slug: 'events', sortOrder: 3 },
  ];

  for (const cat of articleCategories) {
    await prisma.articleCategory.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }
  console.log('✅ Article categories created');

  // Create Sample Article
  const newsCategory = await prisma.articleCategory.findUnique({
    where: { slug: 'news' },
  });

  if (newsCategory) {
    await prisma.article.upsert({
      where: { slug: 'exim-supports-thai-exporters-2026' },
      update: {},
      create: {
        categoryId: newsCategory.id,
        authorId: admin.id,
        title: 'EXIM Bank สนับสนุนผู้ส่งออกไทย ปี 2026',
        titleEn: 'EXIM Bank Supports Thai Exporters in 2026',
        slug: 'exim-supports-thai-exporters-2026',
        excerpt: 'EXIM Bank ประกาศมาตรการใหม่สนับสนุนผู้ส่งออกไทย',
        content: 'เนื้อหาบทความ...',
        contentEn: 'Article content...',
        status: 'PUBLISHED',
        isFeatured: true,
        publishedAt: new Date(),
      },
    });
  }
  console.log('✅ Sample articles created');

  // Create Exchange Rates
  const currencies = [
    { code: 'USD', name: 'ดอลลาร์สหรัฐ', buy: 35.50, sell: 35.80 },
    { code: 'EUR', name: 'ยูโร', buy: 38.20, sell: 38.60 },
    { code: 'GBP', name: 'ปอนด์สเตอร์ลิง', buy: 43.50, sell: 44.00 },
    { code: 'JPY', name: 'เยนญี่ปุ่น (100 เยน)', buy: 23.80, sell: 24.20 },
    { code: 'SGD', name: 'ดอลลาร์สิงคโปร์', buy: 26.30, sell: 26.70 },
    { code: 'HKD', name: 'ดอลลาร์ฮ่องกง', buy: 4.50, sell: 4.60 },
    { code: 'CNY', name: 'หยวนจีน', buy: 4.90, sell: 5.00 },
  ];

  for (const currency of currencies) {
    await prisma.exchangeRate.create({
      data: {
        currencyCode: currency.code,
        currencyName: currency.name,
        buyRate: currency.buy,
        sellRate: currency.sell,
        midRate: (currency.buy + currency.sell) / 2,
        effectiveDate: new Date(),
      },
    });
  }
  console.log('✅ Exchange rates created');

  // Create CEO Talk
  await prisma.cEOTalk.upsert({
    where: { slug: 'success-story-thai-exporter' },
    update: {},
    create: {
      companyName: 'บริษัท ABC จำกัด',
      title: 'เรื่องราวความสำเร็จของผู้ส่งออกไทย',
      titleEn: 'Success Story of Thai Exporter',
      slug: 'success-story-thai-exporter',
      description: 'จากธุรกิจเล็กๆ สู่การส่งออกระดับสากล',
      videoUrl: 'https://www.youtube.com/watch?v=example',
      status: 'PUBLISHED',
      isFeatured: true,
      publishedAt: new Date(),
    },
  });
  console.log('✅ CEO Talks created');

  console.log('✨ Database seeding completed successfully!');
}

seedDatabase()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
