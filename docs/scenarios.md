# Main scenarios

## Scenario 1: View available slots

1. Client opens the app.
2. App requests `GET /slots` for the nearest 7 days.
3. App displays available and sold-out slots.
4. If no slots are returned, app displays an empty state.

Success result: client understands what classes are available this week.

## Scenario 2: Filter slots

1. Client opens the slot list.
2. Client chooses a date range or difficulty.
3. App requests slots with filter parameters.
4. App updates the list.

Success result: client sees only matching classes.

## Scenario 3: Book a class

1. Client opens slot details.
2. Client selects equipment option.
3. Client enters name, phone, and allergy comment.
4. Client submits the form.
5. Backend confirms or rejects the booking.
6. App shows confirmation or a clear error.

Success result: confirmed booking appears in "My bookings".

## Scenario 4: Sold-out booking attempt

1. Client opens a slot that appears available.
2. Another client takes the last seat before submission.
3. Client submits booking.
4. Backend rejects the request with `SLOT_FULL`.
5. App shows that there are no seats left.

Success result: no double booking is created; client receives understandable feedback.

## Scenario 5: Cancel a booking

1. Client opens "My bookings".
2. Client presses cancel on an active booking.
3. Backend checks cancellation rules.
4. App updates booking status or shows a late-cancellation message.

Success result: the booking is cancelled only when rules allow it.

## Scenario 6: Studio cancels a class

1. Existing infrastructure cancels a slot.
2. Client API returns related booking with status `studio_cancelled`.
3. App shows "Cancelled by studio" and reason.
4. Rebooking into this slot is disabled.

Success result: client sees the cancellation and cannot book the cancelled slot.

## Scenario 7: Leave a review

1. Client opens a completed booking.
2. Client selects rating and optional comment.
3. App submits review.
4. Booking becomes reviewed.

Success result: chef rating feedback is collected.
