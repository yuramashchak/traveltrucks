
import styles from "./BookingForm.module.css";

export default function BookingForm() {
  return (
    <section className={styles.booking}>
      <h2 className={styles.title}>Book your campervan now</h2>

      <p className={styles.description}>
        Stay connected! We are always ready to help you.
      </p>

      <form className={styles.form}>
        <input
          className={styles.input}
          type="text"
          placeholder="Name*"
        />

        <input
          className={styles.input}
          type="email"
          placeholder="Email*"
        />

        <button className={styles.button} type="button">
          Send
        </button>
      </form>
    </section>
  );
}
