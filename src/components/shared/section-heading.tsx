import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl space-y-4", className)} data-reveal>
      <p className="text-xs uppercase tracking-[0.42em] text-zinc-300">
        {eyebrow}
      </p>
      <h2 className="font-heading text-3xl leading-tight text-white sm:text-5xl">
        {title}
      </h2>
      <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
        {description}
      </p>
    </div>
  );
}
