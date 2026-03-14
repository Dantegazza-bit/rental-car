import type { RentalCar } from "@/types/car";
import CarCard from "@/components/CarCard/CarCard";
import styles from "./CarList.module.css";

interface CarListProps {
  cars: RentalCar[];
}

export default function CarList({ cars }: CarListProps) {
  return (
    <ul className={styles.list}>
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </ul>
  );
}