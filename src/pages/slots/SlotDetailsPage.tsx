import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { MapPin, Star, Timer, Users } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { loadSlot } from "../../app/store";
import { formatDateTime } from "../../shared/lib/date";

export function SlotDetailsPage() {
  const { slotId = "" } = useParams();
  const dispatch = useAppDispatch();
  const slot = useAppSelector((state) => state.app.knownSlots[slotId]);
  const status = useAppSelector((state) => state.app.status);
  const error = useAppSelector((state) => state.app.error);

  useEffect(() => {
    dispatch(loadSlot(slotId));
  }, [dispatch, slotId]);

  if (status === "loading" && !slot) return <p className="muted">Загружаем класс...</p>;
  if (error && !slot) return <p className="alert">{error}</p>;
  if (!slot) return <p className="muted">Класс не найден</p>;

  const canBook = slot.status === "available" && slot.freeSeats > 0;

  return (
    <section className="screen">
      <Link className="backLink" to="/">Назад к расписанию</Link>
      <div className="detailsHero">
        <span className="datePill">{formatDateTime(slot.startsAt)}</span>
        <h2>{slot.program.title}</h2>
        <p>{slot.program.description}</p>
      </div>

      <div className="infoGrid">
        <span><Timer aria-hidden="true" /> {slot.durationMinutes / 60} часа</span>
        <span><Users aria-hidden="true" /> {slot.freeSeats} мест из {slot.capacity}</span>
        <span><Star aria-hidden="true" /> {slot.chef.name}, {slot.chef.rating}</span>
        <span><MapPin aria-hidden="true" /> {slot.studio.address}</span>
      </div>

      <section className="panel">
        <h3>Меню</h3>
        <ul className="menuList">
          {slot.program.menu.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="panel">
        <h3>Прокат</h3>
        <p>Рабочий набор: {slot.rentalKitPrice} ₽. Доступно наборов: {slot.rentalKitsAvailable}.</p>
      </section>

      {slot.status === "cancelled_by_studio" && (
        <p className="alert">Класс отменён студией: {slot.studioCancellationReason}</p>
      )}

      <Link className={canBook ? "primaryButton" : "primaryButton disabled"} to={canBook ? `/book/${slot.id}` : "#"}>
        {canBook ? "Записаться" : "Запись недоступна"}
      </Link>
    </section>
  );
}
