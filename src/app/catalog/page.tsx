"use client";

import { useEffect } from "react";
import Header from "@/components/Header/Header";
import CatalogFilters from "@/components/CatalogFilters/CatalogFilters";
import CarList from "@/components/CarList/CarList";
import LoadMoreButton from "@/components/LoadMoreButton/LoadMoreButton";
import Loader from "@/components/Loader/Loader";
import { useCarsStore } from "@/store/carsStore";
import styles from "./catalog.module.css";

export default function CatalogPage() {
  const { cars, fetchCars, loading, error } = useCarsStore();

  useEffect(() => {
    fetchCars(true);
  }, [fetchCars]);

  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className="container">
          <CatalogFilters />
          {loading && cars.length === 0 ? <Loader /> : <CarList cars={cars} />}
          {error ? <p className={styles.error}>{error}</p> : null}
          <LoadMoreButton />
        </div>
      </main>
    </>
  );
}