import type { Booking, Difficulty, EquipmentChoice, Slot } from "../../entities/types";

export interface SlotFilters {
  dateFrom?: string;
  dateTo?: string;
  difficulty?: Difficulty | "";
}

export interface CreateBookingRequest {
  slotId: string;
  clientName: string;
  phone: string;
  equipment: EquipmentChoice;
  allergies: string;
}

export interface CreateReviewRequest {
  rating: number;
  comment: string;
}

export class ApiError extends Error {
  constructor(
    public code: string,
    message: string
  ) {
    super(message);
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...init
  });

  if (!response.ok) {
    const error = (await response.json().catch(() => null)) as { code?: string; message?: string } | null;
    throw new ApiError(error?.code ?? "API_ERROR", error?.message ?? "Что-то пошло не так");
  }

  return response.json() as Promise<T>;
}

export function fetchSlots(filters: SlotFilters = {}) {
  const params = new URLSearchParams();
  if (filters.dateFrom) params.set("dateFrom", filters.dateFrom);
  if (filters.dateTo) params.set("dateTo", filters.dateTo);
  if (filters.difficulty) params.set("difficulty", filters.difficulty);

  return request<Slot[]>(`/api/slots?${params.toString()}`);
}

export function fetchSlot(slotId: string) {
  return request<Slot>(`/api/slots/${slotId}`);
}

export function createBooking(payload: CreateBookingRequest) {
  return request<Booking>("/api/bookings", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function fetchMyBookings() {
  return request<Booking[]>("/api/bookings/me");
}

export function cancelBooking(bookingId: string) {
  return request<Booking>(`/api/bookings/${bookingId}/cancel`, {
    method: "POST"
  });
}

export function createReview(bookingId: string, payload: CreateReviewRequest) {
  return request<Booking>(`/api/bookings/${bookingId}/review`, {
    method: "POST",
    body: JSON.stringify(payload)
  });
}
