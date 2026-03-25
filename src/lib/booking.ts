import type { Room } from "@/types";

const SERVICE_FEE_RATE = 0.12;

export function getRoomById(rooms: Room[], roomId: string): Room | undefined {
  return rooms.find((room) => room.id === roomId);
}

export function calculateBookingTotal(
  basePrice: number,
  nights: number,
): {
  subtotal: number;
  serviceFee: number;
  total: number;
} {
  const safeNights = Math.max(1, nights);
  const subtotal = basePrice * safeNights;
  const serviceFee = subtotal * SERVICE_FEE_RATE;
  const total = subtotal + serviceFee;

  return {
    subtotal,
    serviceFee,
    total,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
