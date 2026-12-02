"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getReviews } from "@/lib/api";
import Image from "next/image";
import styles from "./Reviews.module.css";

export default function Reviews() {
  const { id } = useParams<{ id: string }>();

  const {
    data: reviews,
    isPending,
    error,
  } = useQuery({
    queryKey: ["reviews", id],
    queryFn: () => getReviews(id),
  });

  if (isPending) return <p>Loading reviews...</p>;
  if (error) return <p>Failed to load reviews.</p>;

  return (
    <section className={styles.reviews}>
      <h2 className={styles.title}>Reviews</h2>

      <div className={styles.list}>
        {reviews.map((review, index) => (
          <article
            className={styles.review}
            key={`${review.reviewer_name}-${index}`}
          >
            <div className={styles.header}>
              <div className={styles.avatar}>
                {review.reviewer_name.charAt(0)}
              </div>

              <div className={styles.author}>
                <p className={styles.name}>{review.reviewer_name}</p>

                <div className={styles.rating}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <Image
                      key={index}
                      src={
                        index < review.reviewer_rating
                          ? "/icons/yellowStar.svg"
                          : "/icons/greyStar.svg"
                      }
                      alt=""
                      width={16}
                      height={16}
                    />
                  ))}
                </div>
              </div>
            </div>

            <p className={styles.comment}>{review.comment}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
