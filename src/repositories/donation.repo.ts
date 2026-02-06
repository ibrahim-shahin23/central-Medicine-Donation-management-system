import { prisma } from "../config/database";
import { Donation, StockItem } from "@prisma/client";

export class DonationRepository {
  async create(data: any): Promise<Donation> {
    try {
      return await prisma.donation.create({
        data,
        include: {
          donor: { select: { id: true, name: true, email: true } },
          city: { select: { id: true, name: true } },
        },
      });
    } catch (error: any) {
      console.error("Error in create donation repository:", error);
      throw new Error(`Failed to create donation: ${error.message}`);
    }
  }

  async findAll(filters?: {
    status?: string;
    donorId?: number;
    donationCenterCityId?: number;
  }): Promise<Donation[]> {
    try {
      return await prisma.donation.findMany({
        where: filters,
        include: {
          donor: { select: { id: true, name: true, email: true } },
          city: { select: { id: true, name: true } },
          stockItems: true,
        },
        orderBy: { id: "desc" },
      });
    } catch (error: any) {
      console.error("Error in findAll donations repository:", error);
      throw new Error(`Failed to fetch donations: ${error.message}`);
    }
  }

  async findById(id: number): Promise<Donation | null> {
    try {
      return await prisma.donation.findUnique({
        where: { id },
        include: {
          donor: { select: { id: true, name: true, email: true } },
          city: { select: { id: true, name: true } },
          stockItems: true,
        },
      });
    } catch (error: any) {
      console.error("Error in findById donation repository:", error);
      throw new Error(`Failed to find donation: ${error.message}`);
    }
  }

  async findByDonor(donorId: number): Promise<Donation[]> {
    try {
      return await prisma.donation.findMany({
        where: { donorId },
        include: {
          city: { select: { id: true, name: true } },
          stockItems: true,
        },
        orderBy: { id: "desc" },
      });
    } catch (error: any) {
      console.error("Error in findByDonor repository:", error);
      throw new Error(`Failed to fetch donations by donor: ${error.message}`);
    }
  }

  async update(id: number, data: any): Promise<Donation> {
    try {
      return await prisma.donation.update({
        where: { id },
        data,
        include: {
          donor: { select: { id: true, name: true, email: true } },
          city: { select: { id: true, name: true } },
        },
      });
    } catch (error: any) {
      console.error("Error in update donation repository:", error);
      throw new Error(`Failed to update donation: ${error.message}`);
    }
  }

  async updateStatus(id: number, status: string, rejectionReasons?: string): Promise<Donation> {
    try {
      return await prisma.donation.update({
        where: { id },
        data: { status, ...(rejectionReasons && { rejectionReasons }) },
        include: {
          donor: { select: { id: true, name: true, email: true } },
          city: { select: { id: true, name: true } },
        },
      });
    } catch (error: any) {
      console.error("Error in updateStatus donation repository:", error);
      throw new Error(`Failed to update donation status: ${error.message}`);
    }
  }

  async delete(id: number): Promise<Donation> {
    try {
      return await prisma.donation.delete({ where: { id } });
    } catch (error: any) {
      console.error("Error in delete donation repository:", error);
      throw new Error(`Failed to delete donation: ${error.message}`);
    }
  }

  async createStockItem(donationId: number, data: {
    medicineName: string;
    dosage: string | null;
    quantityAvailable: number;
    expirationDate: Date;
    storageRequirements: string;
    donationCenterCityId: number;
  }): Promise<StockItem> {
    try {
      return await prisma.stockItem.create({
        data: { donationId, ...data },
      });
    } catch (error: any) {
      console.error("Error in createStockItem repository:", error);
      throw new Error(`Failed to create stock item: ${error.message}`);
    }
  }
}

export default new DonationRepository();