// run with: npm run seed
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const services = [
  { name: 'لیزر موهای زائد', duration: '۴۵ دقیقه', icon: 'laser' },
  { name: 'بوتاکس', duration: '۳۰ دقیقه', icon: 'botox' },
  { name: 'فیشیال و پاکسازی پوست', duration: '۶۰ دقیقه', icon: 'facial' },
  { name: 'میکرونیدلینگ', duration: '۶۰ دقیقه', icon: 'needling' },
  { name: 'مزوتراپی', duration: '۴۵ دقیقه', icon: 'meso' },
  { name: 'جوانسازی پوست', duration: '۹۰ دقیقه', icon: 'renew' },
];

async function main() {
  // don't insert twice if you run the seed again
  if ((await prisma.service.count()) > 0) {
    console.log('services already there, skipping');
    return;
  }
  await prisma.service.createMany({ data: services });
  console.log('services added');
}

main().finally(() => prisma.$disconnect());
