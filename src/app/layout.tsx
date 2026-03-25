import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Aurelia Grand Hotel | Luxury 3D Hospitality Experience",
  description:
    "A high-end immersive portfolio website for a luxury hotel brand built with Next.js, React Three Fiber, Framer Motion, GSAP, and Tailwind CSS.",
  keywords: [
    "luxury hotel",
    "3d portfolio",
    "next.js hotel website",
    "react three fiber",
    "premium hospitality design",
  ],
  openGraph: {
    title: "Aurelia Grand Hotel",
    description: "Immersive 3D storytelling for luxury hospitality.",
    type: "website",
  },
  metadataBase: new URL("https://aurelia-grand.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-black font-sans text-white">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
