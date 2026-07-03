import { useEffect } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { loadBookings, requestCancellation } from "../../app/store";
import type { BookingStatus } from "../../entities/types";
import { formatDateTime } from "../../shared/lib/date";

const statusLabels: Record<BookingStatus, string> = {
  active: "Активна",
  cancelled_by_client: "Отменена вами",
  cancelled_by_studio: "Отменён студией",
  completed: "Завершена"
};

export function MyBookingsPage() {
  const dispatch = useAppDispatch();
  const { bookings, knownSlots, status, error } = useAppSelector((state) => state.app);

  useEffect(() => {
    dispatch(loadBookings());
  }, [dispatch]);

  const cancel = (bookingId: string) => {
    dispatch(requestCancellation(bookingId));
  };

  return (
    <section className="screen">
      <div className="screenHeader">
        <div>
          <span className="eyebrow">Ваши классы</span>
          <h2>Мои записи</h2>
        </div>
      </div>

      {error && <p className="alert">{error}</p>}
      {status === "loading" && <p className="muted">Загружаем записи...</p>}
      {bookings.length === 0 && status !== "loading" && (
        <div className="emptyState">
          <h3>Записей пока нет</h3>
          <p>Выберите класс в расписании и забронируйте место.</p>
        </div>
      )}

      <div className="bookingList">
        {bookings.map((booking) => {
          const slot = knownSlots[booking.slotId];
          const isStudioCancelled = booking.status === "cancelled_by_studio";
          const isCompleted = booking.status === "completed";

          return (
            <article className="bookingCard" key={booking.id}>
              <div>
                <span className="datePill">{slot ? formatDateTime(slot.startsAt) : "Дата уточняется"}</span>
                <h3>{slot?.program.title ?? "Класс"}</h3>
                <p>{booking.equipment === "rent" ? "Прокат набора" : "Своя экипировка"}</p>
              </div>

              <div className="statusLine">
                {isStudioCancelled ? <AlertTriangle aria-hidden="true" /> : booking.status === "active" ? <CheckCircle2 aria-hidden="true" /> : <XCircle aria-hidden="true" />}
                <span>{statusLabels[booking.status]}</span>
              </div>

              {isStudioCancelled && (
                <p className="alert compact">Причина: {booking.studioCancellationReason ?? slot?.studioCancellationReason}</p>
              )}

              {booking.status === "active" && (
                <button className="secondaryButton" onClick={() => cancel(booking.id)} disabled={status === "loading"}>
                  Отменить запись
                </button>
              )}

              {isCompleted && !booking.review && (
                <Link className="secondaryButton" to={`/review/${booking.id}`}>Оценить шефа</Link>
              )}

              {booking.review && <p className="successText">Оценка отправлена: {booking.review.rating}/5</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}
