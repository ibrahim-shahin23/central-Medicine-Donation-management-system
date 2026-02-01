import * as DonationRepo from "../repositories/donation.repo";
import { IDonation } from "../interfaces/donation.interface";
import { isExpiryAtLeastMonths } from "../utils/dateUtils";
import sendEmail from "../utils/email";

export const createDonation = async (data: IDonation) => {
  const reasons = [];

  if (data.packagingStatus !== "unopened") reasons.push("Packaging is opened");
  if (!isExpiryAtLeastMonths(new Date(data.expirationDate))) reasons.push("Expiry less than 6 months");

  if (reasons.length > 0) {
    const donation = await DonationRepo.createDonation({
      ...data,
      status: "rejected",
      rejectionReasons: reasons.join(", "),
    });
    await sendEmail(data.donorId, reasons.join(", "));
    return { status: "rejected", donation };
  }

  const donation = await DonationRepo.createDonation({ ...data, status: "accepted" });
  await DonationRepo.createStockItem(data, donation.id);
  return { status: "accepted", donation };
};
