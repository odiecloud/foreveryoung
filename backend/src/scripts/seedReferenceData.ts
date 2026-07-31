import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config();
const prisma = new PrismaClient();

const run = async () => {
  console.log("Seeding reference data...");

  // MembershipTiers
  const tiers = [
    { slug: "explorer", name: "Explorer", price: 0, durationMonths: 12, discountPercentage: 0, priorityBooking: false, freeCancellations: 0, status: "active", benefits: "Access to standard tours, basic support" },
    { slug: "adventurer", name: "Adventurer", price: 99, durationMonths: 12, discountPercentage: 5, priorityBooking: false, freeCancellations: 1, status: "active", benefits: "5% discount, 1 free cancellation, newsletter" },
    { slug: "voyager", name: "Voyager", price: 249, durationMonths: 12, discountPercentage: 10, priorityBooking: true, freeCancellations: 2, status: "active", benefits: "10% discount, priority booking, 2 free cancellations" },
    { slug: "elite", name: "Elite", price: 499, durationMonths: 12, discountPercentage: 15, priorityBooking: true, freeCancellations: 5, status: "active", benefits: "15% discount, VIP support, 5 free cancellations, exclusive tours" },
  ];

  for (const tier of tiers) {
    await prisma.membershipTier.upsert({
      where: { slug: tier.slug },
      create: tier,
      update: tier,
    });
  }
  console.log(`Upserted ${tiers.length} membership tiers`);

  // CommissionSettings
  const commissions = [
    { rank: "advisor", directRate: 10, level2Rate: 3, level3Rate: 1, mcaOverrideRate: 0, updatedAt: new Date() },
    { rank: "senior_advisor", directRate: 12, level2Rate: 4, level3Rate: 2, mcaOverrideRate: 0, updatedAt: new Date() },
    { rank: "executive_advisor", directRate: 15, level2Rate: 5, level3Rate: 3, mcaOverrideRate: 0, updatedAt: new Date() },
    { rank: "mca", directRate: 15, level2Rate: 5, level3Rate: 3, mcaOverrideRate: 5, updatedAt: new Date() },
  ];

  for (const c of commissions) {
    await prisma.commissionSetting.upsert({
      where: { rank: c.rank },
      create: c,
      update: c,
    });
  }
  console.log(`Upserted ${commissions.length} commission settings`);

  // SystemSettings
  const settings = [
    { settingKey: "site_name", settingValue: "Forever Young Tours", settingType: "string" },
    { settingKey: "site_email", settingValue: "info@foreveryoungtours.com", settingType: "string" },
    { settingKey: "booking_enabled", settingValue: "true", settingType: "boolean" },
    { settingKey: "maintenance_mode", settingValue: "false", settingType: "boolean" },
    { settingKey: "currency_default", settingValue: "USD", settingType: "string" },
    { settingKey: "deposit_percent_default", settingValue: "25", settingType: "number" },
  ];

  for (const s of settings) {
    await prisma.systemSetting.upsert({
      where: { settingKey: s.settingKey },
      create: { ...s, updatedAt: new Date() },
      update: { ...s, updatedAt: new Date() },
    });
  }
  console.log(`Upserted ${settings.length} system settings`);

  console.log("Reference data seeding complete.");
  await prisma.$disconnect();
};

run().catch((err) => {
  console.error(err);
  prisma.$disconnect();
  process.exit(1);
});
