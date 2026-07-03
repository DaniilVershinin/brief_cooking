import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Filter, Users } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { loadSlots, setFilters } from "../../app/store";
import type { Difficulty } from "../../entities/types";
import { addDays, formatDateTime, toDateInputValue } from "../../shared/lib/date";

const today = toDateInputValue(new Date());
const weekAhead = toDateInputValue(addDays(new Date(), 7));

const difficultyLabel: Record<Difficulty, string> = {
  beginner: "Новичкам",
  experienced: "С опытом",
  advanced: "Продвинутый"
};

export function SlotsPage() {
  const dispatch = useAppDispatch();
  const { slots, status, filters, error } = useAppSelector((state) => state.app);

  useEffect(() => {
    const initialFilters = { dateFrom: today, dateTo: weekAhead, difficulty: "" as const };
    dispatch(setFilters(initialFilters));
    dispatch(loadSlots(initialFilters));
  }, [dispatch]);

  const updateFilter = (field: "dateFrom" | "dateTo" | "difficulty", value: string) => {
    const next = { ...filters, [field]: value };
    dispatch(setFilters(next));
    dispatch(loadSlots(next));
  };

  return (
    <section className="screen">
      <div className="screenHeader">
        <div>
          <span className="eyebrow">Ближайшие 7 дней</span>
          <h2>Выберите класс</h2>
        </div>
      </div>

      <div className="filterPanel" aria-label="Фильтры">
        <Filter aria-hidden="true" />
        <label>
          С
          <input value={filters.dateFrom ?? today} type="date" onChange={(event) => updateFilter("dateFrom", event.target.value)} />
        </label>
        <label>
          По
          <input value={filters.dateTo ?? weekAhead} type="date" onChange={(event) => updateFilter("dateTo", event.target.value)} />
        </label>
        <label>
          Уровень
          <select value={filters.difficulty ?? ""} onChange={(event) => updateFilter("difficulty", event.target.value)}>
            <option value="">Любой</option>
            <option value="beginner">Новичкам</option>
            <option value="experienced">С опытом</option>
            <option value="advanced">Продвинутый</option>
          </select>
        </label>
      </div>

      {error && <p className="alert">{error}</p>}
      {status === "loading" && <p className="muted">Загружаем расписание...</p>}
      {status !== "loading" && slots.length === 0 && (
        <div className="emptyState">
          <h3>Пока нет доступных классов</h3>
          <p>Попробуйте выбрать другой период или вернуться чуть позже.</p>
        </div>
      )}

      <div className="slotList">
        {slots.map((slot) => (
          <Link className="slotCard" key={slot.id} to={`/slots/${slot.id}`}>
            <div>
              <span className="datePill">{formatDateTime(slot.startsAt)}</span>
              <h3>{slot.program.title}</h3>
              <p>{slot.program.description}</p>
            </div>
            <div className="cardMeta">
              <span>{difficultyLabel[slot.program.difficulty]}</span>
              <span>
                <Users aria-hidden="true" /> {slot.freeSeats}/{slot.capacity}
              </span>
              <span className={slot.status === "cancelled_by_studio" ? "dangerText" : ""}>
                {slot.status === "available" ? "Есть места" : slot.status === "sold_out" ? "Мест нет" : "Отменён"}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
