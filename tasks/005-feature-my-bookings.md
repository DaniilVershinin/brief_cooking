# Task 005: Feature - my bookings, cancellation, and review

## Goal

Let the client view their bookings, cancel active bookings, see studio cancellations, and review completed classes.

## Related requirements

- R-008: studio-cancelled booking is visible with reason.
- R-010: client can cancel when allowed.
- R-011: late cancellation is blocked.
- R-012: client can leave a chef rating after a completed class.

## Prompts used

- "Ты frontend-разработчик. Реализуй экран 'Мои записи' для клиента: активные записи, отмена клиентом, статус 'Отменён студией' с причиной и отзыв после завершённого класса."
- "Обработай ограничения отмены: решение принимает backend API, а интерфейс показывает понятную ошибку или обновлённый статус брони."

## Work done

- Added "My bookings" screen.
- Added MSW-backed `GET /bookings/me`.
- Added cancellation action with backend rule simulation.
- Added review form for completed bookings.

## Manual check

- Open "My bookings".
- Verify active, studio-cancelled, and completed bookings.
- Cancel an active booking and verify status change.
- Open a completed booking review form and submit a rating.
