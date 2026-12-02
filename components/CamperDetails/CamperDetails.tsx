"use client";

import Reviews from "@/components/Reviews/Reviews";
import BookingForm from "@/components/BookingForm/BookingForm";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getCampersById } from "@/lib/api";
import styles from "./CamperDetails.module.css";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import Image from "next/image";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

export default function CamperDetails() {
  const { id } = useParams<{ id: string }>();
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const { data, isPending, error } = useQuery({
    queryKey: ["camper", id],
    queryFn: () => getCampersById(id),
  });

  if (isPending) return <p>Loading camper...</p>;
  if (error) return <p>Failed to load camper.</p>;

  const gallery = [...(data.gallery ?? [])].sort((a, b) => a.order - b.order);

  const location = data.location.split(", ").reverse().join(", ");

  const formatValue = (value: string) =>
    value
      .replaceAll("_", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());

  return (
    <>
      <div className={styles.page}>
        <section className={styles.overview}>
          <div className={styles.gallery}>
            <Swiper
              spaceBetween={10}
              navigation={true}
              thumbs={{
                swiper:
                  thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
              }}
              modules={[FreeMode, Navigation, Thumbs]}
              className={styles.mainSwiper}
            >
              {gallery.map((image) => (
                <SwiperSlide key={image.id}>
                  <Image
                    className={styles.mainImage}
                    src={image.original}
                    alt={data.name}
                    width={638}
                    height={505}
                    priority
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            <Swiper
              onSwiper={setThumbsSwiper}
              spaceBetween={32}
              slidesPerView={4}
              freeMode={true}
              watchSlidesProgress={true}
              modules={[FreeMode, Navigation, Thumbs]}
              className={styles.thumbnails}
            >
              {gallery.map((image) => (
                <SwiperSlide key={image.id}>
                  <Image
                    className={styles.thumbnail}
                    src={image.thumb}
                    alt={data.name}
                    width={136}
                    height={144}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className={styles.information}>
            <div className={styles.summary}>
              <h1 className={styles.title}>{data.name}</h1>

              <div className={styles.meta}>
                <span>
                  <Image src="/icons/yellowStar.svg" alt="" width={16} height={16} />
                  {data.rating} ({data.totalReviews} Reviews)
                </span>
                <span>
                 <Image src="/icons/map.svg" alt="" width={16} height={16} />
                  {location}
                </span>
              </div>

              <p className={styles.price}>€{data.price}</p>

              <p className={styles.description}>{data.description}</p>
            </div>

            <div className={styles.vehicleDetails}>
              <h2>Vehicle details</h2>

              <div className={styles.features}>
                {[
                  data.transmission,
                  data.engine,
                  data.form,
                  ...data.amenities,
                ].map((feature, index) => (
                  <span className={styles.feature} key={`${feature}-${index}`}>
                    {formatValue(feature)}
                  </span>
                ))}
              </div>

              <div className={styles.specifications}>
                <p>
                  <span>Form</span>
                  <span>{formatValue(data.form)}</span>
                </p>
                <p>
                  <span>Length</span>
                  <span>{data.length}</span>
                </p>
                <p>
                  <span>Width</span>
                  <span>{data.width}</span>
                </p>
                <p>
                  <span>Height</span>
                  <span>{data.height}</span>
                </p>
                <p>
                  <span>Tank</span>
                  <span>{data.tank}</span>
                </p>
                <p>
                  <span>Consumption</span>
                  <span>{data.consumption}</span>
                </p>
              </div>
            </div>
          </div>
        </section>
        <div className={styles.bottomSection}>
          <Reviews />
          <BookingForm />
        </div>
      </div>
    </>
  );
}
