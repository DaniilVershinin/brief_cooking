# Bug 003: API cancels non-active booking

## Symptom

The mock API allows cancellation requests for bookings that are already cancelled by the studio, cancelled by the client, or completed. A direct API call can incorrectly change booking flow assumptions and may increase `freeSeats` for a slot that should not be affected.

## Related requirements

- R-010: the client can cancel a booking only when cancellation is allowed.
- R-011: cancellation restrictions are enforced by the backend and shown as a clear message.
- TC-008: client cancellation changes only an active booking.

## Prompt used

- "Ты QA-инженер. Проверь API-сценарии отмены брони: активная запись, уже отменённая запись, завершённая запись и отмена студией. Найди дефекты, которые могут нарушить доступность мест."

## Root cause

The `POST /api/bookings/:bookingId/cancel` mock handler checked the booking existence and time window, but did not verify that the booking status was `active`.

## Fix

The cancellation handler now rejects every non-active booking with `409 BOOKING_NOT_ACTIVE`. Only active bookings can move to `cancelled_by_client` and return a seat to the slot.

## Manual check

- Send `POST /api/bookings/booking-studio-cancelled/cancel`.
- Verify HTTP status `409`.
- Verify response code `BOOKING_NOT_ACTIVE`.
