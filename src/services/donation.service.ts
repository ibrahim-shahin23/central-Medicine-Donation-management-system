import donationRepository from "../repositories/donation.repo";
import { CreateDonationDto, UpdateDonationDto } from "../dto/donation.dto";
import { isExpiryAtLeastMonths } from "../utils/dateUtils";

export const createDonation = async (data: CreateDonationDto) => {
  try {
    // Business validation
    const errors = validateDonationBusiness(data);

    // If validation fails, create rejected donation
    if (errors.length > 0) {
      const donation = await donationRepository.create({
        ...data,
        status: "rejected",
        rejectionReasons: errors.join(", "),
      });

      return {
        success: false,
        message: "Donation rejected due to validation errors",
        data: donation,
        errors,
      };
    }

    // Create accepted donation
    const donation = await donationRepository.create({
      ...data,
      status: "accepted",
    });

    // Create stock item
    await donationRepository.createStockItem(donation.id, {
      medicineName: donation.medicineName,
      dosage: donation.dosage,
      quantityAvailable: donation.quantity,
      expirationDate: donation.expirationDate,
      storageRequirements: donation.storageRequirements,
      donationCenterCityId: donation.donationCenterCityId,
    });

    return {
      success: true,
      message: "Donation accepted and added to stock",
      data: donation,
    };
  } catch (error: any) {
    console.error("Error in createDonation service:", error);
    return {
      success: false,
      message: "Failed to create donation",
      error: error.message,
    };
  }
};

export const getAllDonations = async (filters?: {
  status?: string;
  donorId?: number;
  donationCenterCityId?: number;
}) => {
  try {
    const donations = await donationRepository.findAll(filters);

    return {
      success: true,
      message: "Donations retrieved successfully",
      data: donations,
    };
  } catch (error: any) {
    console.error("Error in getAllDonations service:", error);
    return {
      success: false,
      message: "Failed to fetch donations",
      error: error.message,
    };
  }
};

export const getDonationById = async (id: number) => {
  try {
    const donation = await donationRepository.findById(id);

    if (!donation) {
      return {
        success: false,
        message: "Donation not found",
      };
    }

    return {
      success: true,
      message: "Donation retrieved successfully",
      data: donation,
    };
  } catch (error: any) {
    console.error("Error in getDonationById service:", error);
    return {
      success: false,
      message: "Failed to fetch donation",
      error: error.message,
    };
  }
};

export const getDonationsByDonor = async (donorId: number) => {
  try {
    const donations = await donationRepository.findByDonor(donorId);

    if (donations.length === 0) {
      return {
        success: false,
        message: "No donations found for this donor",
      };
    }

    return {
      success: true,
      message: "Donations retrieved successfully",
      data: donations,
    };
  } catch (error: any) {
    console.error("Error in getDonationsByDonor service:", error);
    return {
      success: false,
      message: "Failed to fetch donations",
      error: error.message,
    };
  }
};

export const updateDonation = async (id: number, data: UpdateDonationDto) => {
  try {
    const existingDonation = await donationRepository.findById(id);

    if (!existingDonation) {
      return {
        success: false,
        message: "Donation not found",
      };
    }

    const donation = await donationRepository.update(id, data);

    return {
      success: true,
      message: "Donation updated successfully",
      data: donation,
    };
  } catch (error: any) {
    console.error("Error in updateDonation service:", error);
    return {
      success: false,
      message: "Failed to update donation",
      error: error.message,
    };
  }
};

export const updateDonationStatus = async (
  id: number,
  status: string,
  rejectionReasons?: string
) => {
  try {
    const existingDonation = await donationRepository.findById(id);

    if (!existingDonation) {
      return {
        success: false,
        message: "Donation not found",
      };
    }

    const donation = await donationRepository.updateStatus(id, status, rejectionReasons);

    return {
      success: true,
      message: "Donation status updated successfully",
      data: donation,
    };
  } catch (error: any) {
    console.error("Error in updateDonationStatus service:", error);
    return {
      success: false,
      message: "Failed to update donation status",
      error: error.message,
    };
  }
};

export const deleteDonation = async (id: number) => {
  try {
    const existingDonation = await donationRepository.findById(id);

    if (!existingDonation) {
      return {
        success: false,
        message: "Donation not found",
      };
    }

    const donation = await donationRepository.delete(id);

    return {
      success: true,
      message: "Donation deleted successfully",
      data: donation,
    };
  } catch (error: any) {
    console.error("Error in deleteDonation service:", error);
    return {
      success: false,
      message: "Failed to delete donation",
      error: error.message,
    };
  }
};

// Helper function for business validation
const validateDonationBusiness = (data: CreateDonationDto): string[] => {
  const errors: string[] = [];

  if (data.packagingStatus !== "unopened") {
    errors.push("Only unopened packages are accepted");
  }

  if (!isExpiryAtLeastMonths(new Date(data.expirationDate), 6)) {
    errors.push("Medicine must have at least 6 months before expiration");
  }

  return errors;
};