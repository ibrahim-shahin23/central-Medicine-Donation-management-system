import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // Cities
  const cities = [
    { name: "Cairo", latitude: 30.04, longitude: 31.23 },
    { name: "Alexandria", latitude: 31.2, longitude: 29.9 },
    { name: "Giza", latitude: 30.01, longitude: 31.21 },
    { name: "Luxor", latitude: 25.7, longitude: 32.65 },
    { name: "Aswan", latitude: 24.09, longitude: 32.9 },
  ];
  await prisma.city.createMany({ data: cities });

  // Donors
  const donors = [
    { nationalId: "10001", name: "Ali", email: "ali@example.com", cityId: 1 },
    { nationalId: "10002", name: "Sara", email: "sara@example.com", cityId: 2 },
    { nationalId: "10003", name: "Omar", email: "omar@example.com", cityId: 3 },
    { nationalId: "10004", name: "Laila", email: "laila@example.com", cityId: 4 },
    { nationalId: "10005", name: "Hassan", email: "hassan@example.com", cityId: 5 },
  ];
  const createdDonors = [];
  for (const donor of donors) {
    createdDonors.push(await prisma.donor.create({ data: donor }));
  }

  // Donations
  const donationsData = [
    { donorId: 1, medicineName: "Panadol", dosage: "500mg", quantity: 100, expirationDate: new Date("2027-01-01"), packagingStatus: "unopened", storageRequirements: "room_temp", donationCenterCityId: 1, status: "accepted" },
    { donorId: 2, medicineName: "Ibuprofen", dosage: "200mg", quantity: 50, expirationDate: new Date("2026-05-01"), packagingStatus: "unopened", storageRequirements: "room_temp", donationCenterCityId: 2, status: "accepted" },
    { donorId: 3, medicineName: "Amoxicillin", dosage: "250mg", quantity: 70, expirationDate: new Date("2026-12-01"), packagingStatus: "unopened", storageRequirements: "refrigerated", donationCenterCityId: 3, status: "accepted" },
    { donorId: 4, medicineName: "Aspirin", dosage: "100mg", quantity: 40, expirationDate: new Date("2025-08-01"), packagingStatus: "unopened", storageRequirements: "room_temp", donationCenterCityId: 4, status: "accepted" },
    { donorId: 5, medicineName: "Cough Syrup", dosage: "10ml", quantity: 30, expirationDate: new Date("2026-03-01"), packagingStatus: "unopened", storageRequirements: "room_temp", donationCenterCityId: 5, status: "accepted" },
  ];
  const donations = [];
  for (const d of donationsData) {
    donations.push(await prisma.donation.create({ data: d }));
  }

  // Stock Items (from Donations)
  const stockItems = donations.map((d) => ({
    donationId: d.id,
    medicineName: d.medicineName,
    dosage: d.dosage,
    quantityAvailable: d.quantity,
    expirationDate: d.expirationDate,
    storageRequirements: d.storageRequirements,
    donationCenterCityId: d.donationCenterCityId,
  }));
  for (const s of stockItems) {
    await prisma.stockItem.create({ data: s });
  }

  // Hospitals
  const hospitals = [
    { name: "Cairo Hospital", cityId: 1, email: "cairo@hospital.com" },
    { name: "Alexandria Hospital", cityId: 2, email: "alex@hospital.com" },
    { name: "Giza Hospital", cityId: 3, email: "giza@hospital.com" },
    { name: "Luxor Hospital", cityId: 4, email: "luxor@hospital.com" },
    { name: "Aswan Hospital", cityId: 5, email: "aswan@hospital.com" },
  ];
  const createdHospitals = [];
  for (const h of hospitals) {
    createdHospitals.push(await prisma.hospital.create({ data: h }));
  }

  // Requests
  const requestsData = [
    { hospitalId: 1, medicineName: "Panadol", dosage: "500mg", quantityRequired: 20, patientStatus: "Emergency", status: "pending" },
    { hospitalId: 2, medicineName: "Ibuprofen", dosage: "200mg", quantityRequired: 10, patientStatus: "Routine", status: "pending" },
    { hospitalId: 3, medicineName: "Amoxicillin", dosage: "250mg", quantityRequired: 30, patientStatus: "Emergency", status: "pending" },
    { hospitalId: 4, medicineName: "Aspirin", dosage: "100mg", quantityRequired: 15, patientStatus: "Routine", status: "pending" },
    { hospitalId: 5, medicineName: "Cough Syrup", dosage: "10ml", quantityRequired: 5, patientStatus: "Emergency", status: "pending" },
  ];
  for (const r of requestsData) {
    await prisma.request.create({ data: r });
  }

  console.log("Database seeded successfully!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
