import type { Camper, CamperResponse, Review } from "@/types/camper";
import type { Filters, CampersFilters } from "@/types/filters";

export interface Pagination extends Partial<Filters> {
  page?: number;
  perPage?: number;
}

export interface BookingRequest {
  name: string;
  email: string;
}

export async function getCampers(
  pagination: Pagination,
): Promise<CamperResponse> {
  const params = new URLSearchParams();
  params.set("page", String(pagination.page ?? 1));
  params.set("perPage", String(pagination.perPage ?? 4));

  if (pagination.location) params.set("location", pagination.location);
  if (pagination.form) params.set("form", pagination.form);
  if (pagination.engine) params.set("engine", pagination.engine);
  if (pagination.transmission)
    params.set("transmission", pagination.transmission);

  const response = await fetch(
    `https://campers-api.goit.study/campers?${params}`,
  );

  if (!response.ok) {
    throw new Error("Не вдалось отримати кемперів");
  }

  const data: CamperResponse = await response.json();

  return data;
}

export async function getCampersFilters(): Promise<CampersFilters> {
  const response = await fetch(
    "https://campers-api.goit.study/campers/filters",
  );

  if (!response.ok) {
    throw new Error("Не вдалося отримати фільтри");
  }

  const data: CampersFilters = await response.json();

  return data;
}

export async function getCampersById(id: string): Promise<Camper> {
  const response = await fetch(`https://campers-api.goit.study/campers/${id}`);

  if (!response.ok) {
    throw new Error("Не вдалося отримати кемпера");
  }

  const data: Camper = await response.json();

  return data;
}

export async function getReviews(id: string): Promise<Review[]> {
  const response = await fetch(
    `https://campers-api.goit.study/campers/${id}/reviews`,
  );

  if (!response.ok) {
    throw new Error("Не вдалося отримати відгуки");
  }

  const data: Review[] = await response.json();

  return data;
}

export async function createBooking(
  camperId: string,
  booking: BookingRequest,
) {
  const response = await fetch(
    `https://campers-api.goit.study/campers/${camperId}/booking-requests`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(booking),
    },
  );

  if (!response.ok) {
    throw new Error("Не вдалося відправити заявку на бронювання");
  }

  return response.json();
}