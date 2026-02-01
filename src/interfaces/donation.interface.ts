export interface IDonation {
  donorId: number;
  medicineName: string;
  dosage?: string;
  quantity: number;
  expirationDate: Date;
  packagingStatus: "unopened" | "opened";
  storageRequirements: "room_temp" | "refrigerated";
  donationCenterCityId: number;
}