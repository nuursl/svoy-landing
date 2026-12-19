import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function PricingSection() {
  // Static minimal pricing with clean billing toggle lives in client wrapper below — wait, keep file simple client component
  return <PricingInner />;
}

import { PricingClient } from "./PricingClient";
function PricingInner() {
  void ArrowRight;
  void Reveal;
  return <PricingClient />;
}
