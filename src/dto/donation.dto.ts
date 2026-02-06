import { z } from "zod";

export const createDonationSchema = z.object({
  donorId: z.coerce.number().min(1, { message: "Donor ID is required" }),
  medicineName: z.string().min(1, { message: "Medicine name is required" }),
  dosage: z.string().optional(),
  quantity: z.coerce.number().positive({ message: "Quantity must be greater than 0" }),
  expirationDate: z.preprocess(
    (val) => (typeof val === "string" || val instanceof Date ? new Date(val) : undefined),
    z.date().refine((date) => !isNaN(date.getTime()), { message: "Invalid date format" })
  ),
  packagingStatus: z.enum(["unopened", "opened"], {
    message: "Packaging status must be either 'unopened' or 'opened'",
  }),
  storageRequirements: z.enum(["room_temp", "refrigerated"], {
    message: "Storage requirement must be 'room_temp' or 'refrigerated'",
  }),
  donationCenterCityId: z.coerce.number().min(1, { message: "Donation center city is required" }),
});

export const updateDonationSchema = z.object({
  medicineName: z.string().min(1).optional(),
  dosage: z.string().optional(),
  quantity: z.coerce.number().positive().optional(),
  expirationDate: z.preprocess(
    (val) => (typeof val === "string" || val instanceof Date ? new Date(val) : undefined),
    z.date().refine((date) => !isNaN(date.getTime())).optional()
  ),
  packagingStatus: z.enum(["unopened", "opened"]).optional(),
  storageRequirements: z.enum(["room_temp", "refrigerated"]).optional(),
});

export const updateDonationStatusSchema = z.object({
  status: z.enum(["pending", "accepted", "rejected"], {
    message: "Status must be 'pending', 'accepted', or 'rejected'",
  }),
  rejectionReasons: z.string().optional(),
});

export type CreateDonationDto = z.infer<typeof createDonationSchema>;
export type UpdateDonationDto = z.infer<typeof updateDonationSchema>;
export type UpdateDonationStatusDto = z.infer<typeof updateDonationStatusSchema>;