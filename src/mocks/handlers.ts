import { http, HttpResponse } from "msw";
import type { Booking, EquipmentChoice } from "../entities/types";
import { bookings, slots } from "./db";

function apiError(status: number, code: string, message: string) {
  return HttpResponse.json({ code, message }, { status });
}

function isInRange(value: string, from?: string | null, to?: string | null) {
  const time = new Date(value).getTime();
  const fromTime = from ? new Date(from).setHours(0, 0, 0, 0) : Number.NEGATIVE_INFINITY;
  const toTime = to ? new Date(to).setHours(23, 59, 59, 999) : Number.POSITIVE_INFINITY;
  return time >= fromTime && time <= toTime;
}

export const handlers = [
  http.get("/api/slots", ({ request }) => {
    const url = new URL(request.url);
    const difficulty = url.searchParams.get("difficulty");
    const dateFrom = url.searchParams.get("dateFrom");
    const dateTo = url.searchParams.get("dateTo");

    const result = slots.filter((slot) => {
      const difficultyMatches = !difficulty || slot.program.difficulty === difficulty;
      return difficultyMatches && isInRange(slot.startsAt, dateFrom, dateTo);
    });

    return HttpResponse.json(result);
  }),

  http.get("/api/slots/:slotId", ({ params }) => {
    const slot = slots.find((item) => item.id === params.slotId);
    if (!slot) return apiError(404, "SLOT_NOT_FOUND", "Класс не найден");
    return HttpResponse.json(slot);
  }),

  http.post("/api/bookings", async ({ request }) => {
    const body = (await request.json()) as {
      slotId?: string;
      clientName?: string;
      phone?: string;
      equipment?: EquipmentChoice;
      allergies?: string;
    };

    if (!body.slotId || !body.clientName || !body.phone || !body.equipment) {
      return apiError(400, "VALIDATION_ERROR", "Заполните обязательные поля");
    }

    const slot = slots.find((item) => item.id === body.slotId);
    if (!slot) return apiError(404, "SLOT_NOT_FOUND", "Класс не найден");
    if (slot.status === "cancelled_by_studio") {
      return apiError(409, "SLOT_CANCELLED", "Студия отменила этот класс");
    }
    if (slot.freeSeats <= 0 || slot.status === "sold_out") {
      return apiError(409, "SLOT_FULL", "На этот класс уже нет мест");
    }
    if (body.equipment === "rent" && slot.rentalKitsAvailable <= 0) {
      return apiError(409, "RENTAL_KITS_UNAVAILABLE", "Рабочие наборы для проката закончились");
    }

    slot.freeSeats -= 1;
    if (slot.freeSeats === 0) slot.status = "sold_out";
    if (body.equipment === "rent") slot.rentalKitsAvailable -= 1;

    const booking: Booking = {
      id: `booking-${Date.now()}`,
      slotId: slot.id,
      status: "active",
      clientName: body.clientName,
      phone: body.phone,
      equipment: body.equipment,
      allergies: body.allergies ?? "",
      createdAt: new Date().toISOString(),
      review: null
    };

    bookings.unshift(booking);
    return HttpResponse.json(booking, { status: 201 });
  }),

  http.get("/api/bookings/me", () => {
    return HttpResponse.json(bookings);
  }),

  http.post("/api/bookings/:bookingId/cancel", ({ params }) => {
    const booking = bookings.find((item) => item.id === params.bookingId);
    if (!booking) return apiError(404, "BOOKING_NOT_FOUND", "Запись не найдена");
    if (booking.status !== "active") {
      return apiError(409, "BOOKING_NOT_ACTIVE", "Отменить можно только активную запись");
    }

    const slot = slots.find((item) => item.id === booking.slotId);
    if (!slot) return apiError(404, "SLOT_NOT_FOUND", "Класс не найден");

    const minutesBeforeStart = (new Date(slot.startsAt).getTime() - Date.now()) / 60000;
    if (minutesBeforeStart < 60) {
      return apiError(409, "LATE_CANCELLATION", "Отмена доступна не позднее чем за час до начала");
    }

    booking.status = "cancelled_by_client";
    slot.freeSeats += 1;
    if (slot.status === "sold_out") slot.status = "available";
    return HttpResponse.json(booking);
  }),

  http.post("/api/bookings/:bookingId/review", async ({ params, request }) => {
    const booking = bookings.find((item) => item.id === params.bookingId);
    if (!booking) return apiError(404, "BOOKING_NOT_FOUND", "Запись не найдена");
    if (booking.status !== "completed") {
      return apiError(409, "BOOKING_NOT_COMPLETED", "Оценку можно оставить только после класса");
    }
    if (booking.review) return apiError(409, "REVIEW_ALREADY_EXISTS", "Отзыв уже оставлен");

    const body = (await request.json()) as { rating?: number; comment?: string };
    if (!body.rating || body.rating < 1 || body.rating > 5) {
      return apiError(400, "VALIDATION_ERROR", "Поставьте оценку от 1 до 5");
    }

    booking.review = {
      rating: body.rating,
      comment: body.comment ?? "",
      createdAt: new Date().toISOString()
    };

    return HttpResponse.json(booking);
  })
];
