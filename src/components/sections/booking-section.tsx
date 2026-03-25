"use client";

import { addDays, differenceInCalendarDays, format } from "date-fns";
import { motion } from "framer-motion";
import { CalendarIcon, CheckCircle2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { DateRange } from "react-day-picker";
import { toast } from "sonner";
import {
  calculateBookingTotal,
  formatCurrency,
  getRoomById,
} from "@/lib/booking";
import { bookingHighlights, rooms } from "@/lib/data";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function BookingSection() {
  const [roomId, setRoomId] = useState(rooms[0].id);
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 2),
  });
  const [submitting, setSubmitting] = useState(false);

  const selectedRoom = useMemo(
    () => getRoomById(rooms, roomId) ?? rooms[0],
    [roomId],
  );
  const nights = useMemo(() => {
    if (!range?.from || !range?.to) return 1;
    return Math.max(differenceInCalendarDays(range.to, range.from), 1);
  }, [range]);

  const totals = useMemo(
    () => calculateBookingTotal(selectedRoom.basePrice, nights),
    [selectedRoom.basePrice, nights],
  );

  const handleBookingSubmit = async () => {
    if (!range?.from || !range?.to) {
      toast.error("Please select your check-in and check-out dates.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          roomId,
          checkIn: range.from.toISOString(),
          checkOut: range.to.toISOString(),
          nights,
          guests: 2,
          total: totals.total,
        }),
      });

      const data: {
        success?: boolean;
        message?: string;
        confirmationCode?: string;
      } = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Booking request failed.");
      }

      toast.success(
        `Reservation requested successfully. Confirmation: ${data.confirmationCode}`,
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to submit booking request.";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="booking" className="bg-zinc-950 px-6 py-28 sm:px-12">
      <div className="mx-auto max-w-7xl space-y-14">
        <SectionHeading
          eyebrow="Booking"
          title="Reserve your stay in a fluid, concierge-inspired interface"
          description="Choose dates, suite category, and instantly preview your estimated total in a premium checkout experience."
        />

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 rounded-3xl border border-white/12 bg-white/6 p-6 backdrop-blur-xl"
          >
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">
                Stay Dates
              </p>
              <Popover>
                <PopoverTrigger
                  render={
                    <Button
                      variant="outline"
                      className={cn(
                        "h-12 w-full justify-start rounded-xl border-white/20 bg-black/35 text-left text-white hover:bg-white/10",
                        !range && "text-zinc-400",
                      )}
                    />
                  }
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {range?.from ? (
                    range.to ? (
                      <span>
                        {format(range.from, "LLL dd, y")} -{" "}
                        {format(range.to, "LLL dd, y")}
                      </span>
                    ) : (
                      format(range.from, "LLL dd, y")
                    )
                  ) : (
                    "Select date range"
                  )}
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto border-white/15 bg-black/95 p-0"
                  align="start"
                >
                  <Calendar
                    mode="range"
                    selected={range}
                    onSelect={setRange}
                    numberOfMonths={2}
                    defaultMonth={range?.from}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">
                Room Selection
              </p>
              <Select
                value={roomId}
                onValueChange={(value) => value && setRoomId(value)}
              >
                <SelectTrigger className="h-12 rounded-xl border-white/20 bg-black/35 text-white">
                  <SelectValue placeholder="Select room" />
                </SelectTrigger>
                <SelectContent className="border-white/20 bg-black text-white">
                  {rooms.map((room) => (
                    <SelectItem key={room.id} value={room.id}>
                      {room.name} ({formatCurrency(room.basePrice)}/night)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3 rounded-2xl border border-white/10 bg-black/40 p-4">
              <p className="text-sm text-zinc-300">Included with your stay</p>
              {bookingHighlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-center gap-2 text-sm text-zinc-200"
                >
                  <CheckCircle2 className="h-4 w-4 text-amber-200" />
                  {highlight}
                </div>
              ))}
            </div>

            <Button
              onClick={handleBookingSubmit}
              disabled={submitting}
              className="h-12 w-full rounded-xl bg-amber-300 text-black hover:bg-amber-200"
            >
              {submitting ? "Securing Your Reservation..." : "Confirm Booking"}
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/12 bg-gradient-to-br from-white/12 to-black/55 p-6"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-zinc-400">
              Price Summary
            </p>
            <h3 className="mt-4 font-heading text-3xl text-white">
              {selectedRoom.name}
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              {selectedRoom.description}
            </p>

            <div className="mt-8 space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 text-zinc-200">
                <span>Nightly Rate</span>
                <span>{formatCurrency(selectedRoom.basePrice)}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2 text-zinc-200">
                <span>Nights</span>
                <span>{nights}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2 text-zinc-200">
                <span>Subtotal</span>
                <span>{formatCurrency(totals.subtotal)}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2 text-zinc-200">
                <span>Service & Experience Fee</span>
                <span>{formatCurrency(totals.serviceFee)}</span>
              </div>
              <div className="flex items-center justify-between pt-2 text-lg font-semibold text-amber-200">
                <span>Total</span>
                <span>{formatCurrency(totals.total)}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
