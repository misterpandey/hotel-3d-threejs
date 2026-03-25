"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { brand } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.email("Please enter a valid email"),
  message: z.string().min(10, "Please share at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSubmitted(true);
    form.reset();
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="bg-black px-6 py-28 sm:px-12">
      <div className="mx-auto max-w-7xl space-y-14">
        <SectionHeading
          eyebrow="Contact"
          title="Plan your next stay with our concierge team"
          description="Share your preferences for rooms, dining, wellness, and events. We will craft a bespoke itinerary for your visit."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.form
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 rounded-3xl border border-white/12 bg-white/6 p-6 backdrop-blur-xl"
          >
            <div className="space-y-2">
              <Label htmlFor="name" className="text-zinc-200">
                Full Name
              </Label>
              <Input
                id="name"
                {...form.register("name")}
                className="h-11 border-white/20 bg-black/35 text-white"
                placeholder="Your name"
              />
              <p className="text-xs text-red-300">
                {form.formState.errors.name?.message}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-200">
                Email Address
              </Label>
              <Input
                id="email"
                {...form.register("email")}
                className="h-11 border-white/20 bg-black/35 text-white"
                placeholder="you@example.com"
              />
              <p className="text-xs text-red-300">
                {form.formState.errors.email?.message}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-zinc-200">
                Message
              </Label>
              <Textarea
                id="message"
                {...form.register("message")}
                className="min-h-32 border-white/20 bg-black/35 text-white"
                placeholder="Tell us your preferred dates, room style, and occasion"
              />
              <p className="text-xs text-red-300">
                {form.formState.errors.message?.message}
              </p>
            </div>

            <Button
              type="submit"
              className="h-11 rounded-xl bg-amber-300 text-black hover:bg-amber-200"
            >
              Send Request
            </Button>

            {submitted ? (
              <p className="text-sm text-emerald-300">
                Thank you. Our concierge will contact you shortly.
              </p>
            ) : null}
          </motion.form>

          <div className="space-y-4 rounded-3xl border border-white/12 bg-gradient-to-br from-white/10 to-black/55 p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
              Direct Concierge
            </p>
            <div className="space-y-2 text-sm text-zinc-200">
              <p>Address: {brand.address}</p>
              <p>Phone: {brand.phone}</p>
              <p>Email: {brand.email}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-zinc-300">
              Typical response time: under 20 minutes for priority travel and
              reservation requests.
            </div>
            <div className="flex gap-2">
              {[
                { label: "Instagram", href: "https://instagram.com" },
                { label: "X", href: "https://x.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/20 px-4 py-2 text-xs text-zinc-200 hover:bg-white/10"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
