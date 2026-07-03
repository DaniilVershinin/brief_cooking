# API contract

The API is the canonical schema for this educational project. The existing backend is a black box and owns all transactional guarantees.

Base URL in the app: `/api`.

## Common error shape

```json
{
  "code": "SLOT_FULL",
  "message": "No seats left for this class"
}
```

## GET /slots

Returns cooking class slots.

Query parameters:

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `dateFrom` | ISO date | today | Start of date filter. |
| `dateTo` | ISO date | today + 7 days | End of date filter. |
| `difficulty` | `beginner` / `experienced` / `advanced` | empty | Optional difficulty filter. |

Response `200`:

```json
[
  {
    "id": "slot-001",
    "startsAt": "2026-07-05T15:00:00+03:00",
    "durationMinutes": 180,
    "status": "available",
    "capacity": 12,
    "freeSeats": 5,
    "rentalKitsAvailable": 4,
    "rentalKitPrice": 500,
    "program": {
      "id": "program-italy",
      "title": "Italian basics",
      "difficulty": "beginner",
      "menu": ["Fresh pasta", "Tomato sauce", "Tiramisu"],
      "description": "Simple Italian kitchen for beginners"
    },
    "chef": {
      "id": "chef-anna",
      "name": "Anna Morozova",
      "rating": 4.9
    },
    "studio": {
      "address": "Moscow, Loft Kitchen, Building 4"
    }
  }
]
```

## GET /slots/{slotId}

Returns one slot by id.

Errors:

- `404 SLOT_NOT_FOUND`

## POST /bookings

Creates a booking if the backend atomically confirms availability.

Request:

```json
{
  "slotId": "slot-001",
  "clientName": "Maria",
  "phone": "+79990000000",
  "equipment": "rent",
  "allergies": "Nuts"
}
```

Response `201`:

```json
{
  "id": "booking-001",
  "slotId": "slot-001",
  "status": "active",
  "clientName": "Maria",
  "phone": "+79990000000",
  "equipment": "rent",
  "allergies": "Nuts",
  "createdAt": "2026-07-03T12:00:00+03:00",
  "review": null
}
```

Errors:

- `409 SLOT_FULL`
- `409 SLOT_CANCELLED`
- `409 RENTAL_KITS_UNAVAILABLE`
- `400 VALIDATION_ERROR`

## GET /bookings/me

Returns current client bookings.

Response `200`:

```json
[
  {
    "id": "booking-001",
    "slotId": "slot-001",
    "status": "active",
    "studioCancellationReason": null,
    "clientName": "Maria",
    "phone": "+79990000000",
    "equipment": "rent",
    "allergies": "Nuts",
    "createdAt": "2026-07-03T12:00:00+03:00",
    "review": null
  }
]
```

## POST /bookings/{bookingId}/cancel

Cancels a booking when backend rules allow it.

Response `200`: updated booking.

Errors:

- `409 LATE_CANCELLATION`
- `404 BOOKING_NOT_FOUND`

## POST /bookings/{bookingId}/review

Adds a chef review for a completed booking.

Request:

```json
{
  "rating": 5,
  "comment": "Great chef and clear explanations"
}
```

Response `200`: updated booking.

Errors:

- `409 BOOKING_NOT_COMPLETED`
- `409 REVIEW_ALREADY_EXISTS`
- `400 VALIDATION_ERROR`
