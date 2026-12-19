import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Контейнер секций — всегда видимый (opacity: 1), чтобы ни один блок никогда
 * не оставался пустым при быстром скролле, переходе по якорю или на слабых телефонах.
 */
export function Reveal({ children, className = "" }: RevealProps) {
  return <div className={className}>{children}</div>;
}
