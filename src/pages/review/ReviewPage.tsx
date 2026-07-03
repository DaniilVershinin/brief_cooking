import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useParams } from "react-router-dom";
import { z } from "zod";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { loadBookings, submitReview } from "../../app/store";

const reviewSchema = z.object({
  rating: z.coerce.number().min(1, "Минимум 1").max(5, "Максимум 5"),
  comment: z.string().max(300, "Комментарий слишком длинный").default("")
});

type ReviewForm = z.infer<typeof reviewSchema>;

export function ReviewPage() {
  const { bookingId = "" } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const booking = useAppSelector((state) => state.app.bookings.find((item) => item.id === bookingId));
  const slot = useAppSelector((state) => (booking ? state.app.knownSlots[booking.slotId] : undefined));
  const { status, error } = useAppSelector((state) => state.app);

  const form = useForm<ReviewForm>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 5,
      comment: ""
    }
  });

  useEffect(() => {
    if (!booking) dispatch(loadBookings());
  }, [booking, dispatch]);

  const onSubmit = form.handleSubmit(async (values) => {
    const result = await dispatch(submitReview({ bookingId, ...values }));
    if (submitReview.fulfilled.match(result)) navigate("/bookings");
  });

  if (!booking) return <p className="muted">Загружаем запись...</p>;

  return (
    <section className="screen">
      <Link className="backLink" to="/bookings">Назад к записям</Link>
      <div className="screenHeader">
        <div>
          <span className="eyebrow">{slot?.chef.name ?? "Шеф"}</span>
          <h2>Оцените класс</h2>
        </div>
      </div>

      <form className="formPanel" onSubmit={onSubmit}>
        <label>
          Оценка
          <input type="number" min="1" max="5" {...form.register("rating")} />
          <span className="fieldError">{form.formState.errors.rating?.message}</span>
        </label>
        <label>
          Комментарий
          <textarea {...form.register("comment")} placeholder="Что понравилось или что улучшить?" />
          <span className="fieldError">{form.formState.errors.comment?.message}</span>
        </label>

        {error && <p className="alert">{error}</p>}
        <button className="primaryButton" type="submit" disabled={status === "loading"}>
          Отправить оценку
        </button>
      </form>
    </section>
  );
}
