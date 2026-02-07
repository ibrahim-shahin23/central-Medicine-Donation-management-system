import { prisma } from "../src/config/database";
import bcrypt from "bcryptjs";

async function main() {
  console.log("Starting database seeding...");

  const hashedPassword = await bcrypt.hash("12345678", 10);

  // =========================
  // Seed Cities
  // =========================
  const citiesData = [
    { name: "Cairo", latitude: 30.04, longitude: 31.23 },
    { name: "Alexandria", latitude: 31.2, longitude: 29.9 },
    { name: "Giza", latitude: 30.01, longitude: 31.21 },
    { name: "Luxor", latitude: 25.7, longitude: 32.65 },
    { name: "Aswan", latitude: 24.09, longitude: 32.9 },
  ];

  for (const city of citiesData) {
    const existingCity = await prisma.city.findFirst({ where: { name: city.name } });
    if (existingCity) {
      await prisma.city.update({
        where: { id: existingCity.id },
        data: { latitude: city.latitude, longitude: city.longitude },
      });
    } else {
      await prisma.city.create({ data: city });
    }
  }
  console.log("Cities upserted");

  // =========================
  // Seed Donors
  // =========================
  const donorsData = [
    { nationalId: "10001", name: "Ali", email: "ali@example.com", password: hashedPassword, cityId: 1 },
    { nationalId: "10002", name: "Sara", email: "sara@example.com", password: hashedPassword, cityId: 2 },
    { nationalId: "10003", name: "Omar", email: "omar@example.com", password: hashedPassword, cityId: 3 },
    { nationalId: "10004", name: "Laila", email: "laila@example.com", password: hashedPassword, cityId: 4 },
    { nationalId: "10005", name: "Hassan", email: "hassan@example.com", password: hashedPassword, cityId: 5 },
  ];

  for (const donor of donorsData) {
    await prisma.donor.upsert({
      where: { email: donor.email },
      update: { name: donor.name, cityId: donor.cityId, password: donor.password },
      create: donor,
    });
  }
  console.log("Donors upserted");

  // =========================
  // Seed Donations + StockItems
  // =========================
  const donationsData = [
    { donorEmail: "ali@example.com", medicineName: "Panadol", dosage: "500mg", quantity: 100, expirationDate: new Date("2027-01-01"), packagingStatus: "unopened", storageRequirements: "room_temp", donationCenterCityId: 1, status: "accepted" },
    { donorEmail: "sara@example.com", medicineName: "Ibuprofen", dosage: "200mg", quantity: 50, expirationDate: new Date("2026-05-01"), packagingStatus: "unopened", storageRequirements: "room_temp", donationCenterCityId: 2, status: "accepted" },
    { donorEmail: "omar@example.com", medicineName: "Amoxicillin", dosage: "250mg", quantity: 70, expirationDate: new Date("2026-12-01"), packagingStatus: "unopened", storageRequirements: "refrigerated", donationCenterCityId: 3, status: "accepted" },
    { donorEmail: "laila@example.com", medicineName: "Aspirin", dosage: "100mg", quantity: 40, expirationDate: new Date("2025-08-01"), packagingStatus: "unopened", storageRequirements: "room_temp", donationCenterCityId: 4, status: "accepted" },
    { donorEmail: "hassan@example.com", medicineName: "Cough Syrup", dosage: "10ml", quantity: 30, expirationDate: new Date("2026-03-01"), packagingStatus: "unopened", storageRequirements: "room_temp", donationCenterCityId: 5, status: "accepted" },
  ];

  const stockItems: any[] = [];

  for (const donationData of donationsData) {
    const donor = await prisma.donor.findUnique({ where: { email: donationData.donorEmail } });
    if (!donor) continue;

    let donation = await prisma.donation.findFirst({
      where: { donorId: donor.id, medicineName: donationData.medicineName },
    });

    if (donation) {
      donation = await prisma.donation.update({
        where: { id: donation.id },
        data: { quantity: donationData.quantity, status: donationData.status },
      });
    } else {
      donation = await prisma.donation.create({
        data: {
          donorId: donor.id,
          medicineName: donationData.medicineName,
          dosage: donationData.dosage,
          quantity: donationData.quantity,
          expirationDate: donationData.expirationDate,
          packagingStatus: donationData.packagingStatus,
          storageRequirements: donationData.storageRequirements,
          donationCenterCityId: donationData.donationCenterCityId,
          status: donationData.status,
        },
      });
    }

    // StockItem
    let stockItem = await prisma.stockItem.findFirst({ where: { donationId: donation.id } });
    if (stockItem) {
      stockItem = await prisma.stockItem.update({
        where: { id: stockItem.id },
        data: { quantityAvailable: donationData.quantity, expirationDate: donationData.expirationDate },
      });
    } else {
      stockItem = await prisma.stockItem.create({
        data: {
          donationId: donation.id,
          medicineName: donationData.medicineName,
          dosage: donationData.dosage,
          quantityAvailable: donationData.quantity,
          expirationDate: donationData.expirationDate,
          storageRequirements: donationData.storageRequirements,
          donationCenterCityId: donationData.donationCenterCityId,
        },
      });
    }

    stockItems.push(stockItem);
  }
  console.log("Donations & StockItems upserted");

  // =========================
  // Seed Hospitals
  // =========================
  const hospitalsData = [
    { name: "Cairo Hospital", cityId: 1, email: "cairo@hospital.com", password: hashedPassword, phone: "01010000001" },
    { name: "Alexandria Hospital", cityId: 2, email: "alex@hospital.com", password: hashedPassword, phone: "01010000002" },
    { name: "Giza Hospital", cityId: 3, email: "giza@hospital.com", password: hashedPassword, phone: "01010000003" },
    { name: "Luxor Hospital", cityId: 4, email: "luxor@hospital.com", password: hashedPassword, phone: "01010000004" },
    { name: "Aswan Hospital", cityId: 5, email: "aswan@hospital.com", password: hashedPassword, phone: "01010000005" },
  ];

  for (const hospital of hospitalsData) {
    await prisma.hospital.upsert({
      where: { email: hospital.email },
      update: { name: hospital.name, cityId: hospital.cityId, password: hospital.password, phone: hospital.phone },
      create: hospital,
    });
  }
  console.log("Hospitals upserted");

  // =========================
  // Seed Requests
  // =========================
  const requestsData = [
    { hospitalEmail: "cairo@hospital.com", medicineName: "Panadol", dosage: "500mg", quantityRequired: 20, patientStatus: "Emergency", status: "pending" },
    { hospitalEmail: "alex@hospital.com", medicineName: "Ibuprofen", dosage: "200mg", quantityRequired: 10, patientStatus: "Routine", status: "pending" },
    { hospitalEmail: "giza@hospital.com", medicineName: "Amoxicillin", dosage: "250mg", quantityRequired: 30, patientStatus: "Emergency", status: "pending" },
    { hospitalEmail: "luxor@hospital.com", medicineName: "Aspirin", dosage: "100mg", quantityRequired: 15, patientStatus: "Routine", status: "pending" },
    { hospitalEmail: "aswan@hospital.com", medicineName: "Cough Syrup", dosage: "10ml", quantityRequired: 5, patientStatus: "Emergency", status: "pending" },
  ];

  const requests: any[] = [];

  for (const reqData of requestsData) {
    const hospital = await prisma.hospital.findUnique({ where: { email: reqData.hospitalEmail } });
    if (!hospital) continue;

    let request = await prisma.request.findFirst({
      where: { hospitalId: hospital.id, medicineName: reqData.medicineName },
    });

    if (request) {
      request = await prisma.request.update({
        where: { id: request.id },
        data: { quantityRequired: reqData.quantityRequired, status: reqData.status },
      });
    } else {
      request = await prisma.request.create({
        data: {
          hospitalId: hospital.id,
          medicineName: reqData.medicineName,
          dosage: reqData.dosage,
          quantityRequired: reqData.quantityRequired,
          patientStatus: reqData.patientStatus,
          status: reqData.status,
        },
      });
    }

    requests.push(request);
  }
  console.log("Requests upserted");

  // =========================
  // Seed RequestResponses
  // =========================
  const requestResponsesData = [
    { requestIndex: 0, stockItemIndex: 0, quantityAllocated: 20, distanceKm: 5.2 },
    { requestIndex: 1, stockItemIndex: 1, quantityAllocated: 10, distanceKm: 4.8 },
    { requestIndex: 2, stockItemIndex: 2, quantityAllocated: 25, distanceKm: 3.1 },
  ];

  for (const rr of requestResponsesData) {
    const request = requests[rr.requestIndex];
    const stockItem = stockItems[rr.stockItemIndex];

    const existingResponse = await prisma.requestResponse.findFirst({
      where: { requestId: request.id, stockItemId: stockItem.id },
    });

    if (existingResponse) {
      await prisma.requestResponse.update({
        where: { id: existingResponse.id },
        data: { quantityAllocated: rr.quantityAllocated, distanceKm: rr.distanceKm, expirationDate: stockItem.expirationDate },
      });
    } else {
      await prisma.requestResponse.create({
        data: {
          requestId: request.id,
          stockItemId: stockItem.id,
          quantityAllocated: rr.quantityAllocated,
          distanceKm: rr.distanceKm,
          expirationDate: stockItem.expirationDate,
        },
      });
    }
  }
  console.log("RequestResponses upserted");

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });