# Data model

The client app uses API-facing models. Internal backend tables and mappings are out of scope.

## Slot

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | External slot id. |
| `startsAt` | ISO datetime | Class start time. |
| `durationMinutes` | number | Usually 180. |
| `status` | `available` / `sold_out` / `cancelled_by_studio` | Backend-owned status. |
| `capacity` | number | 8 or 12 depending on program/equipment limits. |
| `freeSeats` | number | Backend-owned current availability. |
| `rentalKitsAvailable` | number | Free rental kits for this slot. |
| `rentalKitPrice` | number | Rental price in rubles. |
| `program` | Program | Embedded program summary. |
| `chef` | Chef | Embedded chef summary. |
| `studio` | Studio | Studio address. |
| `studioCancellationReason` | string/null | Present for cancelled slots. |

## Program

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | External program id. |
| `title` | string | Program title. |
| `difficulty` | `beginner` / `experienced` / `advanced` | Client filter value. |
| `description` | string | Short program explanation. |
| `menu` | string[] | Menu cooked during class. |

## Chef

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | External chef id. |
| `name` | string | Display name. |
| `rating` | number | Average rating from backend. |

## Booking

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | External booking id. |
| `slotId` | string | Related slot id. |
| `status` | `active` / `cancelled_by_client` / `cancelled_by_studio` / `completed` | Booking lifecycle. |
| `clientName` | string | Entered by client. |
| `phone` | string | Entered by client. |
| `equipment` | `own` / `rent` | Equipment choice. |
| `allergies` | string | Free text. |
| `createdAt` | ISO datetime | Booking creation time. |
| `studioCancellationReason` | string/null | Present when studio cancelled the class. |
| `review` | Review/null | Present after review submission. |

## Review

| Field | Type | Notes |
| --- | --- | --- |
| `rating` | number | Integer from 1 to 5. |
| `comment` | string | Optional comment. |
| `createdAt` | ISO datetime | Review creation time. |
