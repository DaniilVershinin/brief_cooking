import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import { z } from "zod";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { loadSlot, submitBooking } from "../../app/store";
import { formatDateTime } from "../../shared/lib/date";

const bookingSchema = z.object({
  clientName: z.string().min(2, "Укажите имя"),
  phone: z.string().min(10, "Укажите телефон"),
  equipment: z.enum(["own", "rent"]),
  allergies: z.string().max(300, "Слишком длинный комментарий").default("")
});

type BookingForm = z.infer<typeof bookingSchema>;

export function BookingPage() {
  const { slotId = "" } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const slot = useAppSelector((state) => state.app.knownSlots[slotId]);
  const { status, error } = useAppSelector((state) => state.app);

  const form = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      clientName: "",
      phone: "",
      equipment: "own",
      allergies: ""
    }
  });

  useEffect(() => {
    dispatch(loadSlot(slotId));
  }, [dispatch, slotId]);

  const onSubmit = form.handleSubmit(async (values) => {
    const result = await dispatch(submitBooking({ ...values, slotId }));
    if (submitBooking.fulfilled.match(result)) navigate("/bookings");
  });

  if (!slot) return <p className="muted">Загружаем класс...</p>;

  const canBook = slot.status === "available" && slot.freeSeats > 0;

  if (!canBook) {
    return (
      <section className="screen">
        <Link className="backLink" to={`/slots/${slotId}`}>Назад к классу</Link>
        <div className="emptyState">
          <h2>Запись недоступна</h2>
          <p>
            Этот класс уже заполнен или отменён студией. Выберите другой слот в расписании.
          </p>
          <Link className="primaryButton" to="/">К расписанию</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="screen">
      <Link className="backLink" to={`/slots/${slotId}`}>Назад к классу</Link>
      <div className="screenHeader">
        <div>
          <span className="eyebrow">{formatDateTime(slot.startsAt)}</span>
          <h2>Запись на класс</h2>
        </div>
      </div>

      <form className="formPanel" onSubmit={onSubmit}>
        <label>
          Имя
          <input {...form.register("clientName")} placeholder="Например, Мария" />
          <span className="fieldError">{form.formState.errors.clientName?.message}</span>
        </label>

        <label>
          Телефон
          <input {...form.register("phone")} placeholder="+7 999 000-00-00" />
          <span className="fieldError">{form.formState.errors.phone?.message}</span>
        </label>

        <fieldset>
          <legend>Экипировка</legend>
          <label className="radioRow">
            <input type="radio" value="own" {...form.register("equipment")} />
            Свой фартук и ножи
          </label>
          <label className="radioRow">
            <input type="radio" value="rent" {...form.register("equipment")} disabled={slot.rentalKitsAvailable <= 0} />
            Взять рабочий набор за {slot.rentalKitPrice} ₽
          </label>
        </fieldset>

        <label>
          Аллергии и ограничения
          <textarea {...form.register("allergies")} placeholder="Например, орехи, молочные продукты" />
          <span className="fieldError">{form.formState.errors.allergies?.message}</span>
        </label>

        {error && <p className="alert">{error}</p>}
        <button className="primaryButton" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Записываем..." : "Подтвердить запись"}
        </button>
      </form>
    </section>
  );
}
