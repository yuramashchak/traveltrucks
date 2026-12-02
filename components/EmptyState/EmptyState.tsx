import styles from "./EmptyState.module.css";

interface EmptyStateProps {
  onClear: () => void;
}

export default function EmptyState({ onClear }: EmptyStateProps) {
  return (
    <div className={styles.emptyState}>
      <img
        className={styles.illustration}
        src="/images/notFound.png"
        alt="No campers found"
      />

      <div className={styles.content}>
        <h2 className={styles.title}>No campers found</h2>

        <p className={styles.description}>
          We couldn`t find any campers that match your filters.
          <br />
          Try adjusting your search or clearing some filters.
        </p>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.clearButton}
            onClick={onClear}
          >
            <img src="/icons/clear.svg" alt="" width={24} height={24} />
            Clear filters
          </button>

          <button
            type="button"
            className={styles.viewAllButton}
            onClick={onClear}
          >
            View all campers
          </button>
        </div>
      </div>
    </div>
  );
}