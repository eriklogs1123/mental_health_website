import { cn } from "@/lib/utils";

type BrandMarkProps = {
  size?: "sm" | "md" | "lg";
  showGlow?: boolean;
  className?: string;
};

const sizes = {
  sm: "size-8",
  md: "size-10",
  lg: "size-12",
};

export function BrandMark({ size = "md", showGlow = false, className }: BrandMarkProps) {
  return (
    <span
      className={cn(
        "brand-mark relative inline-flex shrink-0 items-center justify-center rounded-xl",
        sizes[size],
        showGlow && "brand-mark-glow",
        className,
      )}
    >
      <svg viewBox="0 0 32 32" fill="none" className="size-[58%]" aria-hidden>
        <path
          d="M8 18.5C8 13.8 11.8 10 16.5 10H17c2.2 0 4 1.8 4 4v1.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M24 18.5C24 13.8 20.2 10 15.5 10H15c-2.2 0-4 1.8-4 4v1.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M8 18.5V21c0 2.2 1.8 4 4 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M24 18.5V21c0 2.2-1.8 4-4 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="16" cy="8" r="1.5" fill="currentColor" />
      </svg>
    </span>
  );
}
