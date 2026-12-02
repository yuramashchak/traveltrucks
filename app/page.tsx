import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      
      <div className={styles.image_container}>
        <Image
          src="/images/camper_main.jpg"
          alt="Camper van"
          width={1788}
          height={864}
          className={styles.hero_image}
        />

        <div className={styles.hero_content}>
          <h1 className={styles.main_description}>Campers of your dreams</h1>

          <h2 className={styles.description}>
            You can find everything you want in our catalog
          </h2>

          <Link href="/catalog" className={styles.hero_button}>
            View Now
          </Link>
        </div>
      </div>
    </div>
  );
}
