import Header from "@/components/Header/Header";
import BookingForm from "@/components/BookingForm/BookingForm";
import { getCarById } from "@/lib/api";
import { formatMileage, getCityCountry } from "@/lib/format";
import styles from "./car-details.module.css";

interface CarDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function CarDetailsPage({
  params,
}: CarDetailsPageProps) {
  const { id } = await params;
  const car = await getCarById(id);
  const { city, country } = getCityCountry(car.address);

  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className={`container ${styles.wrapper}`}>
          <div className={styles.leftColumn}>
            <img
              className={styles.image}
              src={car.img}
              alt={`${car.brand} ${car.model}`}
            />
            <BookingForm />
          </div>

          <div className={styles.rightColumn}>
            <h1 className={styles.title}>
              {car.brand} {car.model}, {car.year}
              <span className={styles.id}> Id: {car.id}</span>
            </h1>

            <div className={styles.metaRow}>
  <p className={styles.metaItem}>
    <img src="/icons/location.svg" alt="" width="16" height="16" />
    <span>
      {city}, {country}
    </span>
  </p>

  <p className={styles.metaItem}>
    <span>Mileage: {formatMileage(car.mileage)}</span>
  </p>
</div>

            <p className={styles.price}>${car.rentalPrice}</p>
            <p className={styles.description}>{car.description}</p>

            <div className={styles.section}>
              <h2 className={styles.subtitle}>Rental Conditions:</h2>
              <ul className={styles.badgeList}>
                {car.rentalConditions.map((item) => (
                  <li key={item} className={styles.badge}>
                    <img src="/icons/check-circle.svg" alt="" width="16" height="16" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.section}>
              <h2 className={styles.subtitle}>Car Specifications:</h2>
              <ul className={styles.badgeList}>
                <li className={styles.badge}>
                  <img src="/icons/calendar.svg" alt="" width="16" height="16" />
                  <span>Year: {car.year}</span>
                </li>
                <li className={styles.badge}>
                  <img src="/icons/car.svg" alt="" width="16" height="16" />
                  <span>Type: {car.type}</span>
                </li>
                <li className={styles.badge}>
                  <img src="/icons/fuel-pump.svg" alt="" width="16" height="16" />
                  <span>Fuel Consumption: {car.fuelConsumption}</span>
                </li>
                <li className={styles.badge}>
                  <img src="/icons/gear.svg" alt="" width="16" height="16" />
                  <span>Engine Size: {car.engineSize}</span>
                </li>
              </ul>
            </div>

            <div className={styles.section}>
              <h2 className={styles.subtitle}>
                Accessories and functionalities:
              </h2>
              <ul className={styles.badgeList}>
                {[...car.accessories, ...car.functionalities].map((item) => (
                  <li key={item} className={styles.badge}>
                    <img src="/icons/check-circle.svg" alt="" width="16" height="16" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}