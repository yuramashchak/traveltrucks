"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

export const Header = () => {
  const pathname = usePathname();
  const isCatalog = pathname === "/catalog";
  return (
    <header className={styles.navbar}>
      <div className={styles.navbar_container}>
        <h1>
          <span className={styles.travel_name}>Travel</span>
          <span className={styles.trucks_name}>Trucks</span>
        </h1>

        <ul className={styles.navigation}>
          <li>
            <Link
              href="/"
              className={`${styles.nav_link} ${
                pathname === "/" ? styles.active : ""
              }`}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              href="/catalog"
              className={`${styles.nav_link} ${
                pathname.startsWith("/catalog") ? styles.active : ""
              }`}
            >
              Catalog
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};
