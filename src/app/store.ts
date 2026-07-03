import { configureStore, createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import * as api from "../shared/api/client";
import type { Booking, Difficulty, Slot } from "../entities/types";

interface AppState {
  slots: Slot[];
  knownSlots: Record<string, Slot>;
  bookings: Booking[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  filters: api.SlotFilters;
}

const initialState: AppState = {
  slots: [],
  knownSlots: {},
  bookings: [],
  status: "idle",
  error: null,
  filters: {}
};

function upsertSlot(map: Record<string, Slot>, slot: Slot) {
  map[slot.id] = slot;
}

export const loadSlots = createAsyncThunk("app/loadSlots", async (filters: api.SlotFilters | undefined) => {
  return api.fetchSlots(filters);
});

export const loadSlot = createAsyncThunk("app/loadSlot", async (slotId: string) => {
  return api.fetchSlot(slotId);
});

export const submitBooking = createAsyncThunk("app/submitBooking", async (payload: api.CreateBookingRequest) => {
  return api.createBooking(payload);
});

export const loadBookings = createAsyncThunk("app/loadBookings", async () => {
  const bookings = await api.fetchMyBookings();
  const slotResults = await Promise.all(bookings.map((booking) => api.fetchSlot(booking.slotId)));
  return { bookings, slots: slotResults };
});

export const requestCancellation = createAsyncThunk("app/requestCancellation", async (bookingId: string) => {
  return api.cancelBooking(bookingId);
});

export const submitReview = createAsyncThunk(
  "app/submitReview",
  async ({ bookingId, rating, comment }: { bookingId: string; rating: number; comment: string }) => {
    return api.createReview(bookingId, { rating, comment });
  }
);

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<{ dateFrom?: string; dateTo?: string; difficulty?: Difficulty | "" }>) {
      state.filters = action.payload;
    },
    clearError(state) {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadSlots.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.slots = action.payload;
        action.payload.forEach((slot) => upsertSlot(state.knownSlots, slot));
      })
      .addCase(loadSlot.fulfilled, (state, action) => {
        state.status = "succeeded";
        upsertSlot(state.knownSlots, action.payload);
      })
      .addCase(loadBookings.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.bookings = action.payload.bookings;
        action.payload.slots.forEach((slot) => upsertSlot(state.knownSlots, slot));
      })
      .addCase(submitBooking.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.bookings.unshift(action.payload);
      })
      .addCase(requestCancellation.fulfilled, (state, action) => {
        state.status = "succeeded";
        const index = state.bookings.findIndex((booking) => booking.id === action.payload.id);
        if (index >= 0) state.bookings[index] = action.payload;
      })
      .addCase(submitReview.fulfilled, (state, action) => {
        state.status = "succeeded";
        const index = state.bookings.findIndex((booking) => booking.id === action.payload.id);
        if (index >= 0) state.bookings[index] = action.payload;
      })
      .addMatcher(
        (action) => action.type.endsWith("/pending"),
        (state) => {
          state.status = "loading";
          state.error = null;
        }
      )
      .addMatcher(
        (action) => action.type.endsWith("/rejected"),
        (state, action: { error: { message?: string } }) => {
          state.status = "failed";
          state.error = action.error.message ?? "Не удалось выполнить действие";
        }
      );
  }
});

export const { setFilters, clearError } = appSlice.actions;

export const store = configureStore({
  reducer: {
    app: appSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
