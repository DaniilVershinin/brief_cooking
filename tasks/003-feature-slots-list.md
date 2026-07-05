# Task 003: Feature - slot list and details

## Goal

Implement the mobile client flow for viewing cooking class slots and opening class details.

## Related requirements

- R-001: client sees available class slots.
- R-002: default list covers nearest 7 days.
- R-003: client can open slot details.
- R-013: empty state for no slots.
- R-014: mobile-first UI.

## Prompts used

- "Ты frontend-разработчик. Реализуй мобильный React + TypeScript экран расписания кулинарных классов: список слотов на 7 дней, фильтры, empty state и переход к деталям."
- "Используй mock API по описанному контракту и не добавляй функции создания или редактирования расписания, программ и шефов."

## Work done

- Added React/Vite application shell.
- Added MSW-backed `/api/slots` and `/api/slots/{id}`.
- Added schedule screen with date and difficulty filters.
- Added details screen with menu, chef, address, seats, and rental info.

## Manual check

- Open the app on a mobile-width viewport.
- Verify that the main screen shows classes for the next 7 days.
- Change filters and verify that the list updates.
- Open a slot card and verify details.
- Verify that sold-out and studio-cancelled classes cannot be booked.
