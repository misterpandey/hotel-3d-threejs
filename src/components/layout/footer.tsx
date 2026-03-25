import Link from "next/link";
import { brand } from "@/lib/data";

const footerLinks = {
  Explore: ["Suites", "Amenities", "Dining", "Wellness"],
  Company: ["About", "Press", "Careers", "Investors"],
  Support: ["FAQ", "Cancellation", "Privacy", "Terms"],
};

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-16 text-zinc-300 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-5">
        <div className="space-y-4 md:col-span-2">
          <p className="font-heading text-2xl text-white">{brand.name}</p>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            {brand.tagLine}
          </p>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
              Newsletter
            </p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                placeholder="Email address"
                className="h-10 flex-1 rounded-xl border border-white/20 bg-black/40 px-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                className="h-10 rounded-xl bg-amber-300 px-4 text-sm font-medium text-black hover:bg-amber-200"
              >
                Subscribe
              </button>
            </div>
          </div>
          <div className="space-y-1 text-sm">
            <p>{brand.address}</p>
            <p>{brand.phone}</p>
            <p>{brand.email}</p>
          </div>
        </div>

        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title} className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
              {title}
            </p>
            <div className="space-y-2">
              {links.map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="block text-sm text-zinc-300 transition-colors hover:text-amber-200"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} Aurelia Grand Hotel. All rights reserved.
        </p>
        <p>Crafted for unforgettable stays and timeless luxury experiences.</p>
      </div>
    </footer>
  );
}
