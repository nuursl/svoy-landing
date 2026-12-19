import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getOwnerContext } from "@/lib/auth";
import { CabinetShell } from "@/components/CabinetShell";

export const dynamic = "force-dynamic";

export default async function CabinetLayout({ children }: { children: ReactNode }) {
  const ctx = await getOwnerContext();
  if (!ctx?.user) redirect("/login");
  if (ctx.user.role === "ADMIN" && !ctx.tenant) redirect("/admin");
  if (!ctx.tenant) redirect("/register");
  if (!ctx.tenant.onboardingCompleted) redirect("/onboarding");

  const trialDaysLeft = ctx.tenant.trialEndsAt
    ? Math.max(
        0,
        Math.ceil((ctx.tenant.trialEndsAt.getTime() - Date.now()) / 86_400_000)
      )
    : null;

  return (
    <CabinetShell
      tenantName={ctx.tenant.name}
      slug={ctx.tenant.slug}
      status={ctx.tenant.status}
      trialDaysLeft={trialDaysLeft}
    >
      {children}
    </CabinetShell>
  );
}
