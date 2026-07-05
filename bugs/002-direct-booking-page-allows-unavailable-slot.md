# Bug 002: Direct booking page allows unavailable slot

## Symptom

If a client opens `/book/slot-cancelled` or `/book/slot-sold-out` directly, the app renders the booking form even though booking must be unavailable.

## Related requirements

- R-005: the client can book a class only if the backend confirms availability.
- R-009: the client cannot book a slot cancelled by the studio.
- TC-006: studio-cancelled slot disables booking.

## Prompt used

- "Ты QA-инженер. Проверь негативные сценарии записи на класс: прямые ссылки, отменённые слоты и слоты без свободных мест. Для найденного дефекта опиши симптом, требования, исправление и проверку."

## Root cause

The details page disabled booking for unavailable slots, but `BookingPage` did not repeat the same availability guard when opened by a direct route.

## Fix

`BookingPage` now checks `slot.status === "available" && slot.freeSeats > 0` after loading the slot. If the slot is sold out or cancelled by the studio, the form is not rendered and the client sees a clear unavailable state.

## Manual check

- Open `/book/slot-cancelled`.
- Verify that the page shows "Запись недоступна".
- Verify that the submit button "Подтвердить запись" is not present.
