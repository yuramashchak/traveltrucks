"use client";

import Loader from "@/components/Loader/Loader";
import styles from "./page.module.css";
import { getCampers } from "@/lib/api";
import { Filters } from "@/components/Filters/Filters";
import type { Filters as FiltersType } from "@/types/filters";
import { useState } from "react";
import CamperCard from "@/components/CamperCard/CamperCard";
import { useInfiniteQuery } from "@tanstack/react-query";
import EmptyState from "@/components/EmptyState/EmptyState";

export default function CatalogPage() {
  const [filtersKey, setFiltersKey] = useState(0);
  const [filters, setFilters] = useState<FiltersType | null>(null);
  const handleClearFilters = () => {
    setFilters(null);
    setFiltersKey((prev) => prev + 1);
  };
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ["campers", filters],
    queryFn: ({ pageParam }) =>
      getCampers({
        page: pageParam,
        perPage: 4,
        ...(filters ?? {}),
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
  });
  const campers = data?.pages.flatMap((page) => page.campers) ?? [];

  const handleFilters = (filters: FiltersType) => {
    setFilters(filters);
  };

  return (
    <div className={styles.catalogLayout}>
      <Filters key={filtersKey} onSearch={handleFilters} />

      <div className={styles.campersList}>
        {isLoading && <Loader />}
        {campers.length === 0 && !isLoading ? (
          <EmptyState onClear={handleClearFilters} />
        ) : (
          campers.map((item) => <CamperCard camper={item} key={item.id} />)
        )}

        <div className={styles.loadMoreWrapper}>
          {hasNextPage && (
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              type="button"
              className={styles.loadMoreButton}
            >
              {isFetchingNextPage ? "Loading..." : "Load more"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
