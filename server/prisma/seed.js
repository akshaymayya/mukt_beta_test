import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting DB Seed...');

  // 1. Create a Test User
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash('password123', salt);

  const testUser = await prisma.user.upsert({
    where: { email: 'test@mukt.com' },
    update: {},
    create: {
      name: 'Beta Tester',
      email: 'test@mukt.com',
      passwordHash,
      journeyStage: 'DEBT_TRAPPED',
    },
  });

  console.log(`✅ Test User created: ${testUser.email} (Password: password123)`);

  // 2. Clear existing test loans to prevent duplicates
  await prisma.payment.deleteMany({ where: { loan: { userId: testUser.id } } });
  await prisma.loan.deleteMany({ where: { userId: testUser.id } });

  // 3. Create Dummy Loans matching Prisma schema precisely
  const loansData = [
    {
      userId: testUser.id,
      lenderName: 'HDFC Bank Credit Card',
      principalOutstanding: 125000,
      interestRateAnnual: 42.0,
      emiAmount: 8000,
      monthsRemaining: 15,
      isActive: true
    },
    {
      userId: testUser.id,
      lenderName: 'SBI Personal Loan',
      principalOutstanding: 380000,
      interestRateAnnual: 14.5,
      emiAmount: 15500,
      monthsRemaining: 24,
      isActive: true
    },
    {
      userId: testUser.id,
      lenderName: 'Axis Auto Loan',
      principalOutstanding: 650000,
      interestRateAnnual: 9.5,
      emiAmount: 18000,
      monthsRemaining: 36,
      isActive: true
    }
  ];

  await prisma.loan.createMany({
    data: loansData
  });

  console.log('✅ Dummy Loans created.');
  console.log('Seeding finished successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
