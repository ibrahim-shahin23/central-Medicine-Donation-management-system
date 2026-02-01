import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const cities = [
    { name: "Cairo", latitude: 30.04, longitude: 31.23 },
    { name: "Alexandria", latitude: 31.2, longitude: 29.9 },
  ];
  await prisma.city.createMany({ data: cities });

  const donor = await prisma.donor.create({
    data: { nationalId: "12345", name: "Ali", email: "ali@example.com", cityId: 1 },
  });

  await prisma.donation.create({
    data: {
      donorId: donor.id,
      medicineName: "Panadol",
      dosage: "500mg",
      quantity: 100,
      expirationDate: new Date("2027-01-01"),
      packagingStatus: "unopened",
      storageRequirements: "room_temp",
      donationCenterCityId: 1,
      status: "accepted",
    },
  });

  console.log("🌱 Database seeded successfully!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
