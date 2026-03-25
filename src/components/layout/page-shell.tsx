"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CustomCursor } from "@/components/shared/custom-cursor";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { RoomsSection } from "@/components/sections/rooms-section";
import { AmenitiesSection } from "@/components/sections/amenities-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { BookingSection } from "@/components/sections/booking-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { LocationSection } from "@/components/sections/location-section";
import { ContactSection } from "@/components/sections/contact-section";
import { VirtualTourSection } from "@/components/sections/virtual-tour-section";
import { AiConcierge } from "@/components/sections/ai-concierge";

export function PageShell() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="overflow-hidden"
      >
        <HeroSection />
        <AboutSection />
        <RoomsSection />
        <AmenitiesSection />
        <GallerySection />
        <BookingSection />
        <TestimonialsSection />
        <LocationSection />
        <VirtualTourSection />
        <ContactSection />
      </motion.main>

      <Footer />
      <AiConcierge />
    </>
  );
}
