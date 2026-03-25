import { NextResponse } from "next/server";
import { z } from "zod";

const conciergeRequestSchema = z.object({
  message: z.string().min(1),
});

function getReply(message: string): string {
  const normalized = message.toLowerCase();

  if (normalized.includes("spa")) {
    return "Aurum Spa is open daily from 8:00 AM to 10:00 PM. I can also help schedule a private wellness ritual.";
  }

  if (normalized.includes("pool")) {
    return "Our infinity pool is heated year-round and private cabanas can be reserved through concierge.";
  }

  if (normalized.includes("book") || normalized.includes("reservation")) {
    return "For the best suite rates, we recommend booking at least 21 days in advance. Would you like a curated package suggestion?";
  }

  if (normalized.includes("airport") || normalized.includes("transfer")) {
    return "Airport chauffeur transfers are available, and are complimentary for signature suites.";
  }

  return "I can assist with suite selection, dining, spa reservations, transportation, and personalized itinerary planning.";
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const { message } = conciergeRequestSchema.parse(payload);

    await new Promise((resolve) => setTimeout(resolve, 450));

    return NextResponse.json({
      success: true,
      reply: getReply(message),
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        reply: "I could not process that request. Please try again.",
      },
      { status: 400 },
    );
  }
}
