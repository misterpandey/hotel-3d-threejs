import { NextResponse } from "next/server";
import { z } from "zod";

const bookingRequestSchema = z.object({
  roomId: z.string().min(1),
  checkIn: z.string().min(1),
  checkOut: z.string().min(1),
  nights: z.number().int().positive(),
  guests: z.number().int().min(1).max(8),
  total: z.number().positive(),
});

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const data = bookingRequestSchema.parse(payload);

    await new Promise((resolve) => setTimeout(resolve, 900));

    return NextResponse.json({
      success: true,
      confirmationCode: `AGR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      message: `Reservation request received for ${data.roomId}.`,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid booking request payload.",
      },
      { status: 400 },
    );
  }
}
