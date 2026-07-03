import type { Booking, Slot } from "../entities/types";
import { addDays } from "../shared/lib/date";

function at(daysFromNow: number, hour: number, minute = 0) {
  const date = addDays(new Date(), daysFromNow);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
}

export const slots: Slot[] = [
  {
    id: "slot-italy",
    startsAt: at(1, 18),
    durationMinutes: 180,
    status: "available",
    capacity: 12,
    freeSeats: 5,
    rentalKitsAvailable: 3,
    rentalKitPrice: 500,
    program: {
      id: "program-italy",
      title: "Итальянская база",
      difficulty: "beginner",
      description: "Паста, соус и десерт для тех, кто хочет уверенно начать.",
      menu: ["Свежая паста", "Томатный соус", "Тирамису"]
    },
    chef: {
      id: "chef-anna",
      name: "Анна Морозова",
      rating: 4.9
    },
    studio: {
      address: "Москва, Лофт Кухня, корпус 4"
    }
  },
  {
    id: "slot-oven",
    startsAt: at(3, 14),
    durationMinutes: 180,
    status: "available",
    capacity: 8,
    freeSeats: 2,
    rentalKitsAvailable: 1,
    rentalKitPrice: 700,
    program: {
      id: "program-oven",
      title: "Печь и сложные техники",
      difficulty: "experienced",
      description: "Интенсив для тех, кто уже готовил и хочет работать с духовкой и таймингом.",
      menu: ["Запечённая рыба", "Овощи конфи", "Тёплый тарт"]
    },
    chef: {
      id: "chef-mark",
      name: "Марк Орлов",
      rating: 4.8
    },
    studio: {
      address: "Москва, Лофт Кухня, корпус 4"
    }
  },
  {
    id: "slot-sold-out",
    startsAt: at(5, 17),
    durationMinutes: 180,
    status: "sold_out",
    capacity: 8,
    freeSeats: 0,
    rentalKitsAvailable: 0,
    rentalKitPrice: 700,
    program: {
      id: "program-asia",
      title: "Паназиатский вечер",
      difficulty: "advanced",
      description: "Воки, соусы и быстрые техники для уверенных участников.",
      menu: ["Лапша вок", "Курица терияки", "Манго sticky rice"]
    },
    chef: {
      id: "chef-dina",
      name: "Дина Сафарова",
      rating: 4.7
    },
    studio: {
      address: "Москва, Лофт Кухня, корпус 4"
    }
  },
  {
    id: "slot-cancelled",
    startsAt: at(2, 19),
    durationMinutes: 180,
    status: "cancelled_by_studio",
    capacity: 12,
    freeSeats: 0,
    rentalKitsAvailable: 0,
    rentalKitPrice: 500,
    studioCancellationReason: "Сорвалась поставка свежих морепродуктов",
    program: {
      id: "program-seafood",
      title: "Морепродукты без паники",
      difficulty: "experienced",
      description: "Работа с креветками, мидиями и соусами.",
      menu: ["Мидии в белом вине", "Креветки гриль", "Цитрусовый салат"]
    },
    chef: {
      id: "chef-anna",
      name: "Анна Морозова",
      rating: 4.9
    },
    studio: {
      address: "Москва, Лофт Кухня, корпус 4"
    }
  },
  {
    id: "slot-completed",
    startsAt: at(-2, 16),
    durationMinutes: 180,
    status: "available",
    capacity: 12,
    freeSeats: 3,
    rentalKitsAvailable: 2,
    rentalKitPrice: 500,
    program: {
      id: "program-bread",
      title: "Хлебная мастерская",
      difficulty: "beginner",
      description: "Закваска, тесто и понятная домашняя выпечка.",
      menu: ["Фокачча", "Пшеничный хлеб", "Травяное масло"]
    },
    chef: {
      id: "chef-lev",
      name: "Лев Ким",
      rating: 4.5
    },
    studio: {
      address: "Москва, Лофт Кухня, корпус 4"
    }
  }
];

export const bookings: Booking[] = [
  {
    id: "booking-active",
    slotId: "slot-oven",
    status: "active",
    clientName: "Мария",
    phone: "+79990000000",
    equipment: "own",
    allergies: "Нет",
    createdAt: at(-1, 12),
    review: null
  },
  {
    id: "booking-studio-cancelled",
    slotId: "slot-cancelled",
    status: "cancelled_by_studio",
    clientName: "Мария",
    phone: "+79990000000",
    equipment: "rent",
    allergies: "Орехи",
    createdAt: at(-1, 13),
    studioCancellationReason: "Сорвалась поставка свежих морепродуктов",
    review: null
  },
  {
    id: "booking-completed",
    slotId: "slot-completed",
    status: "completed",
    clientName: "Мария",
    phone: "+79990000000",
    equipment: "rent",
    allergies: "",
    createdAt: at(-5, 11),
    review: null
  }
];

export function resetMockDb() {
  bookings.splice(0, bookings.length);
  bookings.push(
    {
      id: "booking-active",
      slotId: "slot-oven",
      status: "active",
      clientName: "Мария",
      phone: "+79990000000",
      equipment: "own",
      allergies: "Нет",
      createdAt: at(-1, 12),
      review: null
    },
    {
      id: "booking-studio-cancelled",
      slotId: "slot-cancelled",
      status: "cancelled_by_studio",
      clientName: "Мария",
      phone: "+79990000000",
      equipment: "rent",
      allergies: "Орехи",
      createdAt: at(-1, 13),
      studioCancellationReason: "Сорвалась поставка свежих морепродуктов",
      review: null
    },
    {
      id: "booking-completed",
      slotId: "slot-completed",
      status: "completed",
      clientName: "Мария",
      phone: "+79990000000",
      equipment: "rent",
      allergies: "",
      createdAt: at(-5, 11),
      review: null
    }
  );
}
