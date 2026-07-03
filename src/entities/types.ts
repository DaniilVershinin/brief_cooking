export type Difficulty = "beginner" | "experienced" | "advanced";

export type SlotStatus = "available" | "sold_out" | "cancelled_by_studio";

export type BookingStatus =
  | "active"
  | "cancelled_by_client"
  | "cancelled_by_studio"
  | "completed";

export type EquipmentChoice = "own" | "rent";

export interface Program {
  id: string;
  title: string;
  difficulty: Difficulty;
  description: string;
  menu: string[];
}

export interface Chef {
  id: string;
  name: string;
  rating: number;
}

export interface Studio {
  address: string;
}

export interface Slot {
  id: string;
  startsAt: string;
  durationMinutes: number;
  status: SlotStatus;
  capacity: number;
  freeSeats: number;
  rentalKitsAvailable: number;
  rentalKitPrice: number;
  program: Program;
  chef: Chef;
  studio: Studio;
  studioCancellationReason?: string | null;
}

export interface Review {
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  slotId: string;
  status: BookingStatus;
  clientName: string;
  phone: string;
  equipment: EquipmentChoice;
  allergies: string;
  createdAt: string;
  studioCancellationReason?: string | null;
  review: Review | null;
}

export interface ApiErrorShape {
  code: string;
  message: string;
}
