"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function MobileStickyCta() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const ctaSection = document.getElementById("cta");
    if (!ctaSection) return;

    const updateVisibility = () => {
      const rect = ctaSection.getBoundingClientRect();
      setHidden(rect.top <= window.innerHeight - 24);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-cream/95 px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-200 md:hidden ${
        hidden ? "translate-y-full pointer-events-none" : "translate-y-0"
      }`}
      aria-hidden={hidden}
    >
      <Link
        href="/demo/"
        tabIndex={hidden ? -1 : 0}
        className="flex h-[52px] w-full items-center justify-center rounded-full bg-tomato text-[16px] font-semibold text-ink active:scale-[0.99]"
      >
        Открыть демо
      </Link>
    </div>
  );
}
