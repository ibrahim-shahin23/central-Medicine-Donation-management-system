import { Request, Response } from "express";
import * as DonationService from "../services/donation.service";
import ApiResponse from "../utils/ApiResponse";

export const createDonation = async (req: Request, res: Response) => {
  const result = await DonationService.createDonation(req.body);

  if (result.success) {
    return res.status(201).json(ApiResponse.success("Donation created successfully", result.data));
  }

  return res.status(400).json(ApiResponse.fail(result.message || "Operation failed", result.errors || result.error));
};

export const getAllDonations = async (req: Request, res: Response) => {
  const filters = {
    status: req.query.status as string | undefined,
    donorId: req.query.donorId ? parseInt(req.query.donorId as string) : undefined,
    donationCenterCityId: req.query.donationCenterCityId 
      ? parseInt(req.query.donationCenterCityId as string) 
      : undefined,
  };

  const result = await DonationService.getAllDonations(filters);

  if (result.success) {
    return res.status(200).json(ApiResponse.success("Fetched donations successfully", result.data));
  }

  return res.status(500).json(ApiResponse.fail(result.message || "Operation failed", result.error));
};

export const getDonationById = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);

  if (isNaN(id)) {
    return res.status(400).json(ApiResponse.fail("Invalid donation ID"));
  }

  const result = await DonationService.getDonationById(id);

  if (result.success) {
    return res.status(200).json(ApiResponse.success("Fetched donation successfully", result.data));
  }

  return res.status(404).json(ApiResponse.fail(result.message || "Donation not found", result.error));
};

export const getDonationsByDonor = async (req: Request, res: Response) => {
  const donorId = parseInt(req.params.donorId as string);

  if (isNaN(donorId)) {
    return res.status(400).json(ApiResponse.fail("Invalid donor ID"));
  }

  const result = await DonationService.getDonationsByDonor(donorId);

  if (result.success) {
    return res.status(200).json(ApiResponse.success("Fetched donor donations successfully", result.data));
  }

  return res.status(404).json(ApiResponse.fail(result.message || "No donations found", result.error));
};

export const updateDonation = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);

  if (isNaN(id)) {
    return res.status(400).json(ApiResponse.fail("Invalid donation ID"));
  }

  const result = await DonationService.updateDonation(id, req.body);

  if (result.success) {
    return res.status(200).json(ApiResponse.success("Donation updated successfully", result.data));
  }

  return res.status(404).json(ApiResponse.fail(result.message || "Operation failed", result.error));
};

export const updateDonationStatus = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);

  if (isNaN(id)) {
    return res.status(400).json(ApiResponse.fail("Invalid donation ID"));
  }

  const { status, rejectionReasons } = req.body;

  const result = await DonationService.updateDonationStatus(id, status, rejectionReasons);

  if (result.success) {
    return res.status(200).json(ApiResponse.success("Donation status updated successfully", result.data));
  }

  return res.status(404).json(ApiResponse.fail(result.message || "Operation failed", result.error));
};

export const deleteDonation = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);

  if (isNaN(id)) {
    return res.status(400).json(ApiResponse.fail("Invalid donation ID"));
  }

  const result = await DonationService.deleteDonation(id);

  if (result.success) {
    return res.status(200).json(ApiResponse.success("Donation deleted successfully", result.data));
  }

  return res.status(404).json(ApiResponse.fail(result.message || "Operation failed", result.error));
};