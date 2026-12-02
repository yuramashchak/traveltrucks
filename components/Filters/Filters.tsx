
"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import styles from "./Filters.module.css";
import Image from "next/image";

import { getCampersFilters } from "@/lib/api";
import type { Filters as FiltersType } from "@/types/filters";

interface FiltersProps {
  onSearch: (filters: FiltersType) => void;
}

export const Filters = ({ onSearch }: FiltersProps) => {
  const [location, setLocation] = useState("");
  const [form, setForm] = useState("");
  const [engine, setEngine] = useState("");
  const [transmission, setTransmission] = useState("");

  const {
    data: filterOptions,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["campersFilters"],
    queryFn: getCampersFilters,
  });

  const handleClear = () => {
    setLocation("");
    setForm("");
    setEngine("");
    setTransmission("");

    onSearch({
      location: "",
      form: "",
      engine: "",
      transmission: "",
    });
  };

  const handleSearch = () => {
    const filterInfo = {
      location: location
        ? `Ukraine, ${location.replace(", Ukraine", "")}`
        : "",
      form,
      engine,
      transmission,
    };

    onSearch(filterInfo);
  };

  const formatLabel = (value: string) =>
    value
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  return (
    <div className={styles.searchSystem}>
      <div className={styles.city}>
        <h2>Location</h2>

        <div className={styles.cityInputWrapper}>
          <Image src="/icons/map.svg" alt="" width={20} height={20} />

          <input
            className={styles.cityName}
            type="text"
            placeholder="City"
            list="city-options"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          />

          <datalist id="city-options">
            <option value="Dnipro, Ukraine" />
            <option value="Kharkiv, Ukraine" />
            <option value="Kyiv, Ukraine" />
            <option value="Lviv, Ukraine" />
            <option value="Odesa, Ukraine" />
            <option value="Poltava, Ukraine" />
            <option value="Sumy, Ukraine" />
          </datalist>
        </div>
      </div>

      <div className={styles.searchByFilters}>
        <h2 className={styles.filtersTitle}>Filters</h2>

        {isLoading && <p>Loading filters...</p>}
        {isError && <p>Failed to load filters.</p>}

        {filterOptions && (
          <>
            <div className={styles.camperFilter}>
              <h3>Camper form</h3>

              {filterOptions.forms.map((item) => (
                <label key={item}>
                  <input
                    type="radio"
                    name="form"
                    value={item}
                    checked={form === item}
                    onChange={(event) => setForm(event.target.value)}
                  />
                  {formatLabel(item)}
                </label>
              ))}
            </div>

            <div className={styles.engineFilter}>
              <h3>Engine</h3>

              {filterOptions.engines.map((item) => (
                <label key={item}>
                  <input
                    type="radio"
                    name="engine"
                    value={item}
                    checked={engine === item}
                    onChange={(event) => setEngine(event.target.value)}
                  />
                  {formatLabel(item)}
                </label>
              ))}
            </div>

            <div className={styles.transmissionFilter}>
              <h3>Transmission</h3>

              {filterOptions.transmissions.map((item) => (
                <label key={item}>
                  <input
                    type="radio"
                    name="transmission"
                    value={item}
                    checked={transmission === item}
                    onChange={(event) => setTransmission(event.target.value)}
                  />
                  {formatLabel(item)}
                </label>
              ))}
            </div>
          </>
        )}

        <div className={styles.filterActions}>
          <button
            type="button"
            className={styles.searchButton}
            onClick={handleSearch}
          >
            Search
          </button>

          <button
            type="button"
            className={styles.clearButton}
            onClick={handleClear}
          >
            <Image src="/icons/clear.svg" alt="" width={24} height={24} />
            Clear filters
          </button>
        </div>
      </div>
    </div>
  );
};
