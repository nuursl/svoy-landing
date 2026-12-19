import { SITE_CONFIG } from "@/lib/site-config";

interface BrandMarkProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
}

/**
 * Кастомный логотип «СВОЙ»: плотный штамп-ярлык (отсылка к наклейке на крафт-пакете)
 * и тяжёлый геометрический вордмарк Unbounded 900.
 */
export function BrandMark({ variant = "dark", size = "md" }: BrandMarkProps) {
  const isLight = variant === "light";
  const boxSize = size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const textSize = size === "sm" ? "text-[17px]" : "text-[20px]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`relative inline-flex ${boxSize} shrink-0 items-center justify-center rounded-[10px] bg-tomato transition-transform duration-200 group-hover:-rotate-3`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-5 w-5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M22.8 10.6C21.3 8.8 19.1 7.8 16.4 7.8C11.4 7.8 7.8 11.3 7.8 16C7.8 20.7 11.4 24.2 16.4 24.2C19.2 24.2 21.5 23.1 22.9 21.2L19.4 18.6C18.6 19.6 17.6 20.1 16.4 20.1C13.9 20.1 12.2 18.4 12.2 16C12.2 13.6 13.9 11.9 16.4 11.9C17.6 11.9 18.6 12.4 19.3 13.3L22.8 10.6Z"
            fill="#141414"
          />
          <circle cx="24" cy="8.2" r="2.6" fill="#FFC93C" />
        </svg>
      </span>
      <span
        className={`font-display ${textSize} font-black tracking-[-0.06em] uppercase leading-none ${
          isLight ? "text-cream" : "text-ink"
        }`}
      >
        {SITE_CONFIG.brandName}
      </span>
    </span>
  );
}
