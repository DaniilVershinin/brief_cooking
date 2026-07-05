# Test cases

## TC-001: Default slot list

- Preconditions: mock backend has slots in the next 7 days.
- Steps: open the app.
- Expected result: client sees the slot list and cards with date, program, difficulty, seats, and status.

## TC-002: Empty state

- Preconditions: selected filters return no slots.
- Steps: choose a date range without classes.
- Expected result: app shows "Пока нет доступных классов".

## TC-003: Slot details

- Preconditions: at least one slot exists.
- Steps: open a slot card.
- Expected result: details page shows menu, chef, address, duration, capacity, and rental tariff.

## TC-004: Successful booking

- Preconditions: selected slot has free seats.
- Steps: open booking page, fill name, phone, equipment, allergies, submit.
- Expected result: booking is created and appears on "Мои записи".

## TC-005: Sold-out booking

- Preconditions: selected slot has `freeSeats = 0` or status `sold_out`.
- Steps: open details page.
- Expected result: booking button is disabled.

## TC-006: Studio-cancelled slot

- Preconditions: selected slot has status `cancelled_by_studio`.
- Steps: open details page.
- Expected result: app shows cancellation reason and disables booking.

## TC-007: My bookings

- Preconditions: client has active, completed, and studio-cancelled bookings.
- Steps: open "Мои записи".
- Expected result: app shows correct statuses and studio cancellation reason.

## TC-008: Client cancellation

- Preconditions: active booking starts more than 1 hour later.
- Steps: press "Отменить запись".
- Expected result: booking status changes to "Отменена вами".

## TC-009: Late cancellation

- Preconditions: active booking starts less than 1 hour later.
- Steps: press "Отменить запись".
- Expected result: backend rejects cancellation and app shows a clear error.

## TC-010: Chef review

- Preconditions: booking is completed and has no review.
- Steps: open review form, select rating, submit.
- Expected result: booking shows submitted rating.

## TC-011: Mock isolation

- Preconditions: one test creates a booking and mutates slot availability.
- Steps: run another test afterwards.
- Expected result: mock backend starts from the original dataset for every test.

## TC-012: Direct URL for unavailable booking page

- Preconditions: slot has status `cancelled_by_studio` or `sold_out`.
- Steps: open `/book/slot-cancelled` or `/book/slot-sold-out` directly.
- Expected result: app shows "Запись недоступна" and does not render the booking submit button.

## TC-013: Cancellation of non-active booking

- Preconditions: booking has status `cancelled_by_studio`, `cancelled_by_client`, or `completed`.
- Steps: send cancellation request for that booking.
- Expected result: API returns `409 BOOKING_NOT_ACTIVE`; slot availability is not changed.
