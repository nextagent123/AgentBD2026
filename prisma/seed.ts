import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || 'caovantaihcm@gmail.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'NextAgent@2026';
  const adminName = process.env.ADMIN_NAME || 'Admin';

  const existing = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (existing) {
    console.log(`Admin account already exists: ${adminEmail}`);
    return;
  }

  const hashedPassword = await bcrypt.hash(adminPassword, 12);

  const admin = await prisma.user.create({
    data: {
      email: adminEmail,
      password: hashedPassword,
      name: adminName,
      role: 'ADMIN',
      status: 'ACTIVE',
    },
  });

  await prisma.commissionRule.create({
    data: {
      name: 'Standard Rate',
      type: 'PERCENTAGE',
      value: 15,
      isDefault: true,
    },
  });

  console.log(`Admin account created: ${admin.email}`);
  console.log('Default commission rule created (15%)');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
