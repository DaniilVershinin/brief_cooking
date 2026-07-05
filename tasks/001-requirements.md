# Task 001: Generate MVP requirements

## Goal

Convert the raw customer letter and later scope clarifications into MVP requirements for the current delivery.

## Related requirements

- R-001 through R-015 in `docs/requirements-mvp.md`.

## Prompts used

- "Ты системный аналитик. По брифу кулинарной студии сформируй требования к MVP только для роли Клиент: user stories, основные сценарии, границы скоупа, out of scope и ключевые допущения."
- "Проверь противоречия в исходном письме заказчика и уточнениях по скоупу. Зафиксируй, что бэкенд, админка и интерфейс шефа уже существуют, а клиентское приложение только потребляет API."

## Work done

- Defined MVP scope for the client mobile app.
- Fixed out-of-scope backend/admin/chef responsibilities.
- Added user stories and main scenarios.
- Captured the black-box backend boundary.

## Manual check

- Requirements mention only the Client role for the current delivery.
- Requirements include default 7-day slots, booking, cancellation, studio cancellation, allergies, equipment, and reviews.
- Online payment and admin schedule editing are explicitly out of scope.
