import type { Camper } from "@/types/camper";
import styles from "./CamperCard.module.css";
import Link from "next/link";

interface CamperCardProps {
  camper: Camper;
}

export default function CamperCard({ camper }: CamperCardProps) {
  return (
    <article className={styles.camperCard}>
      <div className={styles.imageWrapper}>
        <img
          className={styles.camperImage}
          src={camper.coverImage}
          alt={camper.name}
        />
      </div>

      <div className={styles.camperInfo}>
        <div className={styles.header}>
          <h2 className={styles.camperName}>{camper.name}</h2>
          <span className={styles.camperPrice}>€{camper.price}</span>
        </div>

        <div className={styles.metaInfo}>
          <span className={styles.rating}>
            <img src="/icons/yellowStar.svg" alt="" width={16} height={16} />
            {camper.rating} ({camper.totalReviews} Reviews)
          </span>
          <span className={styles.location}>
            <img src="/icons/map.svg" alt="" width={16} height={16} />
            {camper.location.split(", ").reverse().join(", ")}
          </span>
        </div>
        <p className={styles.description}>{camper.description}</p>
        <div className={styles.features}>
          <span className={styles.feature}>
            <img src="/icons/petrol.svg" alt="" width={20} height={20} />
            {camper.engine}
          </span>

          <span className={styles.feature}>
            <img src="/icons/automatic.svg" alt="" width={20} height={20} />
            {camper.transmission}
          </span>

          <span className={styles.feature}>
            <img src="/icons/alcove.svg" alt="" width={20} height={20} />
            {camper.form}
          </span>
        </div>

        <Link
          href={`/catalog/${camper.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.showMoreButton}
        >
          Show more
        </Link>
      </div>
    </article>
  );
}
