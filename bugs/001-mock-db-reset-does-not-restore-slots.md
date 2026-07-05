# Bug 001: Mock DB reset does not restore slot availability

## Symptom

Automated tests mutate slot availability when a booking is created. The next test receives `freeSeats = 4` for `slot-italy` instead of the original `freeSeats = 5`.

## Related requirements

- R-004: backend responses must be handled reliably by the client.
- TC-011: mock backend starts from the original dataset for every test.

## Prompt used

- "Ты QA-инженер. Проверь автотесты MVP и найди дефекты в mock API или тестовой изоляции. Для найденного дефекта опиши симптом, связанные требования, причину, исправление и ручную проверку."

## Root cause

`resetMockDb()` restored bookings but did not restore mutated slot fields such as `freeSeats`, `status`, and `rentalKitsAvailable`.

## Fix

Store deep copies of initial slots and bookings, then restore both arrays in `resetMockDb()`.

## Manual check

- Run `npm run test:run`.
- Verify that the mock isolation test passes after a booking test.
