import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FiltersState, RentalCar } from "@/types/car";
import { getCars } from "@/lib/api";

interface CarsStore {
  cars: RentalCar[];
  favorites: RentalCar[];
  filters: FiltersState;
  page: number;
  totalPages: number;
  loading: boolean;
  error: string | null;

  fetchCars: (isNewSearch?: boolean) => Promise<void>;
  setFilters: (filters: FiltersState) => void;
  loadMore: () => Promise<void>;
  toggleFavorite: (car: RentalCar) => void;
  isFavorite: (id: string) => boolean;
}

const LIMIT = 12;

const initialFilters: FiltersState = {
  brand: "",
  rentalPrice: "",
  minMileage: "",
  maxMileage: "",
};

export const useCarsStore = create<CarsStore>()(
  persist(
    (set, get) => ({
      cars: [],
      favorites: [],
      filters: initialFilters,
      page: 1,
      totalPages: 1,
      loading: false,
      error: null,

      setFilters: (filters) => {
        set({
          filters,
          cars: [],
          page: 1,
          totalPages: 1,
        });
      },

      fetchCars: async (isNewSearch = true) => {
        const { filters } = get();
        const requestPage = isNewSearch ? 1 : get().page;

        set({
          loading: true,
          error: null,
          ...(isNewSearch ? { cars: [] } : {}),
        });

        try {
          const data = await getCars({
            ...filters,
            page: requestPage,
            limit: LIMIT,
          });

          const totalPages = Math.ceil(data.totalCars / LIMIT);

          set((state) => ({
            cars: isNewSearch ? data.cars : [...state.cars, ...data.cars],
            page: requestPage,
            totalPages,
            loading: false,
          }));
        } catch {
          set({
            error: "Failed to load cars",
            loading: false,
          });
        }
      },

      loadMore: async () => {
        const { filters, page, totalPages } = get();

        if (page >= totalPages) return;

        const nextPage = page + 1;

        set({
          loading: true,
          error: null,
        });

        try {
          const data = await getCars({
            ...filters,
            page: nextPage,
            limit: LIMIT,
          });

          const calculatedTotalPages = Math.ceil(data.totalCars / LIMIT);

          set((state) => ({
            cars: [...state.cars, ...data.cars],
            page: nextPage,
            totalPages: calculatedTotalPages,
            loading: false,
          }));
        } catch {
          set({
            error: "Failed to load more cars",
            loading: false,
          });
        }
      },

      toggleFavorite: (car) => {
        const { favorites } = get();
        const exists = favorites.some((item) => item.id === car.id);

        set({
          favorites: exists
            ? favorites.filter((item) => item.id !== car.id)
            : [...favorites, car],
        });
      },

      isFavorite: (id) => {
        return get().favorites.some((item) => item.id === id);
      },
    }),
    {
      name: "rentalcar-storage",
      partialize: (state) => ({
        favorites: state.favorites,
      }),
    }
  )
);