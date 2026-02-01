import prisma from "../config/prisma";
import { IDonation } from "../interfaces/donation.interface";

export const createDonation = async (data: any) => {
  return prisma.donation.create({ data });
};

export const createStockItem = async (donation: IDonation, donationId: number) => {
  return prisma.stockItem.create({
    data: {
      donationId,
      medicineName: donation.medicineName,
      dosage: donation.dosage,
      quantityAvailable: donation.quantity,
      expirationDate: donation.expirationDate,
      storageRequirements: donation.storageRequirements,
      donationCenterCityId: donation.donationCenterCityId,
    },
  });
};
