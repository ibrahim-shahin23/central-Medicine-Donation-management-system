import * as CityRepo from "../repositories/city.repo";

export const getAllCities = async () => {
  try {
    const cities = await CityRepo.getAllCities();
    return { success: true, data: cities };
  } catch (error: any) {
    return {
      success: false,
      message: "Error while fetching cities",
      error: error.message,
    };
  }
};

export const getCityById = async (id: number) => {
  try {
    const city = await CityRepo.getCityById(id);

    if (!city) {
      return { success: false, message: "City not found" };
    }

    return { success: true, data: city };
  } catch (error: any) {
    return {
      success: false,
      message: "Error while fetching city",
      error: error.message,
    };
  }
};