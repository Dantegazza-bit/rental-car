"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo}>
          Rental<span>Car</span>
        </Link>

        <nav>
          <ul className={styles.navList}>
            <li>
              <Link
                href="/"
                className={pathname === "/" ? styles.active : styles.link}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/catalog"
                className={
                  pathname.startsWith("/catalog") ? styles.active : styles.link
                }
              >
                Catalog
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}