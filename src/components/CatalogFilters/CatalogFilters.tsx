"use client";

import { useState } from "react";
import { useCarsStore } from "@/store/carsStore";
import styles from "./CatalogFilters.module.css";

const brands = [
  "Buick",
  "Volvo",
  "Subaru",
  "Audi",
  "BMW",
  "Bentley",
  "Chevrolet",
  "Chrysler",
  "GMC",
  "HUMMER",
  "Aston Martin",
];

const prices = ["30", "40", "50", "60", "70", "80"];

export default function CatalogFilters() {
  const { setFilters, fetchCars, loading } = useCarsStore();

  const [brand, setBrand] = useState("");
  const [rentalPrice, setRentalPrice] = useState("");
  const [minMileage, setMinMileage] = useState("");
  const [maxMileage, setMaxMileage] = useState("");

  const handleSearch = async () => {
    setFilters({
      brand,
      rentalPrice,
      minMileage: minMileage.replace(/\s/g, ""),
      maxMileage: maxMileage.replace(/\s/g, ""),
    });

    await fetchCars(true);
  };

  return (
    <div className={styles.form}>
      <div className={styles.field}>
        <label className={styles.label}>Car brand</label>
        <select
          className={styles.select}
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        >
          <option value="">Choose a brand</option>
          {brands.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Price / 1 hour</label>
        <select
          className={styles.select}
          value={rentalPrice}
          onChange={(e) => setRentalPrice(e.target.value)}
        >
          <option value="">Choose a price</option>
          {prices.map((item) => (
            <option key={item} value={item}>
              To ${item}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Car mileage / km</label>
        <div className={styles.mileageRow}>
          <input
            className={styles.input}
            type="text"
            placeholder="From"
            value={minMileage}
            onChange={(e) => setMinMileage(e.target.value)}
          />
          <input
            className={styles.input}
            type="text"
            placeholder="To"
            value={maxMileage}
            onChange={(e) => setMaxMileage(e.target.value)}
          />
        </div>
      </div>

      <button
        type="button"
        className={styles.button}
        onClick={handleSearch}
        disabled={loading}
      >
        {loading ? "Searching..." : "Search"}
      </button>
    </div>
  );
}