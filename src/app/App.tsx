import { CalendarDays, ClipboardList, ChefHat } from "lucide-react";
import { NavLink, Route, Routes } from "react-router-dom";
import { BookingPage } from "../pages/booking/BookingPage";
import { MyBookingsPage } from "../pages/myBookings/MyBookingsPage";
import { ReviewPage } from "../pages/review/ReviewPage";
import { SlotDetailsPage } from "../pages/slots/SlotDetailsPage";
import { SlotsPage } from "../pages/slots/SlotsPage";

export function App() {
  return (
    <div className="appShell">
      <header className="topbar">
        <div>
          <span className="eyebrow">Кулинарная студия</span>
          <h1>Шеф-стол</h1>
        </div>
        <ChefHat aria-hidden="true" />
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<SlotsPage />} />
          <Route path="/slots/:slotId" element={<SlotDetailsPage />} />
          <Route path="/book/:slotId" element={<BookingPage />} />
          <Route path="/bookings" element={<MyBookingsPage />} />
          <Route path="/review/:bookingId" element={<ReviewPage />} />
        </Routes>
      </main>

      <nav className="bottomNav" aria-label="Основная навигация">
        <NavLink to="/" end>
          <CalendarDays aria-hidden="true" />
          <span>Классы</span>
        </NavLink>
        <NavLink to="/bookings">
          <ClipboardList aria-hidden="true" />
          <span>Записи</span>
        </NavLink>
      </nav>
    </div>
  );
}
