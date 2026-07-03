# MVP requirements: client mobile app for "Chef Table"

## Context

The cooking studio already has backend infrastructure, data storage, schedule generation, chef interfaces, and owner/admin interfaces. The current delivery covers only the client mobile application and the API contract it consumes.

The existing backend is treated as a black-box source of truth. The client does not create or edit slots, programs, chefs, capacity rules, or studio cancellations.

## Goals

- Let clients view available cooking class slots from a phone.
- Let clients book a class without messaging the owner manually.
- Prevent confusing UX around sold-out or cancelled classes by relying on backend responses.
- Let clients see their bookings and class statuses.
- Let clients cancel a booking within allowed rules.
- Let clients leave a chef rating after a completed class.

## MVP scope

- Slot list for the nearest 7 days by default.
- Date and difficulty filters.
- Slot details: program, menu, chef, date, time, address, duration, free seats, equipment rental tariff.
- Booking flow with:
  - client name;
  - phone;
  - equipment choice: own apron/knives or rental kit;
  - allergy comment.
- My bookings screen with active, cancelled, studio-cancelled, and completed bookings.
- Client cancellation flow.
- Chef review flow for completed bookings.
- Mobile-first responsive UI.

## Out of scope

- Admin panel.
- Chef interface.
- Schedule creation and editing.
- Backend transaction implementation.
- Online payments.
- Loyalty program mechanics.
- Real push infrastructure.
- Legacy data migration.

## Functional requirements

| ID | Requirement |
| --- | --- |
| R-001 | The client sees available class slots on the main screen. |
| R-002 | The default slot list covers the nearest 7 days from the current moment. |
| R-003 | The client can open slot details. |
| R-004 | The backend guarantees atomic booking and zero double bookings. The client handles booking refusal. |
| R-005 | The client can book a class if the backend confirms availability. |
| R-006 | The client can choose whether they bring their own equipment or rent a kit. |
| R-007 | The client can provide allergy information before booking. |
| R-008 | A studio-cancelled class remains visible in bookings with status "Cancelled by studio" and reason. |
| R-009 | The client cannot book a slot cancelled by the studio. |
| R-010 | The client can cancel a booking if the cancellation window is still open. |
| R-011 | Late cancellation is blocked by the backend and shown as a clear message. |
| R-012 | The client can leave a chef rating after a completed class. |
| R-013 | If there are no slots, the app shows "No available classes yet". |
| R-014 | The UI is optimized for phone usage. |
| R-015 | API contract is the canonical data schema for this educational project. |

## Non-functional requirements

- The app must be usable on a 360 px wide mobile viewport.
- Main scenarios should work without page reloads.
- API errors must be shown in plain human language.
- Mock API must imitate the external backend contract.
- The project must include test cases and documented bug fixes.
