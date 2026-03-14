"use client";

import Link from "next/link";
import Image from "next/image";
import type { RentalCar } from "@/types/car";
import { formatMileage, getCityCountry } from "@/lib/format";
import { useCarsStore } from "@/store/carsStore";
import styles from "./CarCard.module.css";

interface CarCardProps {
  car: RentalCar;
}

export default function CarCard({ car }: CarCardProps) {
  const { toggleFavorite, isFavorite } = useCarsStore();
  const favorite = isFavorite(car.id);
  const { city, country } = getCityCountry(car.address);

  return (
    <li className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          className={styles.image}
          src={car.img}
          alt={`${car.brand} ${car.model}`}
        />

        <button
          type="button"
          className={styles.favoriteButton}
          onClick={() => toggleFavorite(car)}
          aria-label="Toggle favorite"
        >
          <Image
            src={favorite ? "/icons/heart-active.svg" : "/icons/heart-default.svg"}
            alt="favorite icon"
            width={16}
            height={16}
          />
        </button>
      </div>

      <div className={styles.infoTop}>
        <h3 className={styles.title}>
          {car.brand} <span>{car.model}</span>, {car.year}
        </h3>
        <p className={styles.price}>${car.rentalPrice}</p>
      </div>

      <p className={styles.meta}>
        {city} | {country} | {car.rentalCompany}
      </p>

      <p className={styles.meta}>
        {car.type} | {formatMileage(car.mileage)}
      </p>

      <Link href={`/catalog/${car.id}`} className={styles.button}>
        Read more
      </Link>
    </li>
  );
}