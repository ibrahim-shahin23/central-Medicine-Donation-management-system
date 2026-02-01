export interface IRequest {
  hospitalId: number;
  medicineName: string;
  quantityRequired: number;
  patientStatus: "emergency" | "routine";
}