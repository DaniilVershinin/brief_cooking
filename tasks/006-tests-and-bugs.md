# Task 006: Generate test cases, find bugs, and fix them

## Goal

Create test cases for MVP scenarios and fix exactly 3 bugs found during verification.

## Related requirements

- R-004: no double booking on backend boundary.
- R-009: cancelled slot cannot be booked.
- R-012: completed class can be reviewed.
- R-013: empty state is shown when no slots are returned.

## Prompts used

- "Ты QA-инженер. Сгенерируй тест-кейсы для MVP клиентского приложения кулинарной студии: позитивные сценарии, негативные сценарии и граничные случаи."
- "Проведи проверку реализации, найди 3 дефекта, для каждого опиши симптом, связанные требования, причину, исправление, ручную проверку и предложи автотест."

## Work done

- Added manual test cases in `docs/test-cases.md`.
- Added automated tests for slot list rendering, booking creation, cancelled-slot blocking, direct unavailable booking route, non-active booking cancellation, and mock isolation.
- Found and fixed 3 documented bugs in `bugs/`.
- Bug 001: mock DB reset did not restore mutated slot availability.
- Bug 002: direct booking route rendered a form for cancelled or sold-out slots.
- Bug 003: mock API allowed cancellation of non-active bookings.

## Manual check

- Run `npm run test:run`.
- Run `npm run build`.
- Open the dev server and verify main flows manually: schedule, details, booking, my bookings, review, direct unavailable booking page.
