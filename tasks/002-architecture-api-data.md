# Task 002: Architecture, API contract, and data model

## Goal

Describe how the client app integrates with the existing backend and define the data exchanged through the API.

## Related requirements

- R-004: backend owns zero-double-booking guarantee.
- R-008: studio-cancelled class status is shown to the client.
- R-015: API contract is the canonical schema.

## Prompts used

- "Ты архитектор frontend-интеграции. Для мобильного клиентского приложения кулинарной студии опиши API-контракт с существующим black-box бэкендом и клиентскую модель данных."
- "Учти, что сервер отвечает за транзакционность, отсутствие двойных броней и источник истины по слотам; клиент должен корректно обрабатывать ошибки API."

## Work done

- Added API contract for slots, bookings, cancellation, and reviews.
- Added client-facing data model.
- Defined common backend error codes the UI must handle.

## Manual check

- The contract does not require the client to create slots, programs, or chefs.
- Booking conflicts are represented as backend errors.
- Studio cancellation is represented as status plus reason, not as deleted data.
