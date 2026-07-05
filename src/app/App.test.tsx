import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { App } from "./App";
import { store } from "./store";

function renderApp(path = "/") {
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </Provider>
  );
}

describe("Chef Table client app", () => {
  it("shows cooking class slots for the default week", async () => {
    renderApp("/");

    expect(await screen.findByText("Итальянская база")).toBeInTheDocument();
    expect(screen.getByText("Печь и сложные техники")).toBeInTheDocument();
  });

  it("blocks booking for a studio-cancelled slot", async () => {
    renderApp("/slots/slot-cancelled");

    expect(await screen.findByText(/Класс отменён студией/i)).toBeInTheDocument();
    expect(screen.getByText("Запись недоступна")).toHaveClass("disabled");
  });

  it("does not render booking form for a directly opened cancelled slot", async () => {
    renderApp("/book/slot-cancelled");

    expect(await screen.findByRole("heading", { name: "Запись недоступна" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Подтвердить запись" })).not.toBeInTheDocument();
  });

  it("creates a booking and shows it in my bookings", async () => {
    const user = userEvent.setup();
    renderApp("/book/slot-italy");

    await user.type(await screen.findByLabelText("Имя"), "Иван");
    await user.type(screen.getByLabelText("Телефон"), "+79991234567");
    await user.click(screen.getByLabelText(/Взять рабочий набор/i));
    await user.type(screen.getByLabelText("Аллергии и ограничения"), "Кунжут");
    await user.click(screen.getByRole("button", { name: "Подтвердить запись" }));

    expect(await screen.findByText("Мои записи")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText("Итальянская база")).toBeInTheDocument());
  });

  it("rejects cancellation for non-active bookings", async () => {
    const response = await fetch("/api/bookings/booking-studio-cancelled/cancel", {
      method: "POST"
    });
    const error = await response.json();

    expect(response.status).toBe(409);
    expect(error.code).toBe("BOOKING_NOT_ACTIVE");
  });

  it("starts every test from the original slot availability", async () => {
    const response = await fetch("/api/slots/slot-italy");
    const slot = await response.json();

    expect(slot.freeSeats).toBe(5);
    expect(slot.rentalKitsAvailable).toBe(3);
  });
});
