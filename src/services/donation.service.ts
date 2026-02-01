import prisma from "../config/prisma";
import { CreateDonationDto } from "../dto/donation.dto";
import { isExpiryAtLeastMonths } from "../utils/dateUtils";

export const createDonation = async (data: CreateDonationDto) => {
  try {
    const errors: string[] = [];

    if (data.packagingStatus !== "unopened") errors.push("Packaging must be unopened");
    if (!isExpiryAtLeastMonths(new Date(data.expirationDate))) errors.push("Expiry must be ≥ 6 months");

    if (errors.length > 0) {
      const donation = await prisma.donation.create({
        data: { ...data, status: "rejected", rejectionReasons: errors.join(", ") },
      });
      return { success: false, message: "Donation rejected", data: donation, errors };
    }

    const donation = await prisma.donation.create({
      data: { ...data, status: "accepted" },
    });

    await prisma.stockItem.create({
      data: {
        donationId: donation.id,
        medicineName: donation.medicineName,
        dosage: donation.dosage,
        quantityAvailable: donation.quantity,
        expirationDate: donation.expirationDate,
        storageRequirements: donation.storageRequirements,
        donationCenterCityId: donation.donationCenterCityId,
      },
    });

    return { success: true, data: donation };
  } catch (error: any) {
    return { success: false, message: "Database error while creating donation", error: error.message };
  }
};
