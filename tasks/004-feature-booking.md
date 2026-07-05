# Task 004: Feature - booking flow

## Goal

Let the client book an available class from the mobile app.

## Related requirements

- R-004: backend owns atomic booking.
- R-005: client can book if backend confirms availability.
- R-006: client can choose equipment.
- R-007: client can provide allergy information.

## Prompts used

- "Ты frontend-разработчик. Реализуй сценарий записи клиента на доступный кулинарный класс: форма контактов, выбор своей экипировки или проката, поле аллергий и обработка ошибок API."
- "Проверь, что клиент не полагается на локальную доступность мест как на источник истины, а использует ответ backend API при создании брони."

## Work done

- Added booking form with React Hook Form and Zod validation.
- Added equipment choice and allergy field.
- Added MSW-backed `POST /bookings`.
- Added clear API error handling for sold-out, cancelled, and unavailable-rental cases.

## Manual check

- Open an available class.
- Fill in name, phone, equipment, and allergy fields.
- Submit booking.
- Verify that the app navigates to "My bookings".
- Try to book a sold-out or cancelled class and verify that the app blocks it.
