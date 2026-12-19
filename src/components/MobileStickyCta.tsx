"use client";

import { useEffect, useState } from "react";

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
      <a
        href="/register"
        tabIndex={hidden ? -1 : 0}
        className="flex h-[52px] w-full items-center justify-center rounded-full bg-tomato text-[16px] font-semibold text-ink shadow-[0_8px_22px_-8px_rgba(255,75,43,0.65)] active:scale-[0.99]"
      >
        Запустить бесплатно
      </a>
    </div>
  );
}
