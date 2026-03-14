import axios from "axios";
import type { CarsResponse, RentalCar } from "@/types/car";

const api = axios.create({
  baseURL: "https://car-rental-api.goit.global",
});

interface GetCarsParams {
  brand?: string;
  rentalPrice?: string;
  minMileage?: string;
  maxMileage?: string;
  page?: number;
  limit?: number;
}

export const getCars = async (params: GetCarsParams): Promise<CarsResponse> => {
  const { data } = await api.get<CarsResponse>("/cars", {
    params: {
      brand: params.brand || undefined,
      rentalPrice: params.rentalPrice || undefined,
      minMileage: params.minMileage || undefined,
      maxMileage: params.maxMileage || undefined,
      page: params.page ?? 1,
      limit: params.limit ?? 12,
    },
  });

  return data;
};

export const getCarById = async (id: string): Promise<RentalCar> => {
  const { data } = await api.get<RentalCar>(`/cars/${id}`);
  return data;
};