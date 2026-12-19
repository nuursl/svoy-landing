import { redirect } from "next/navigation";
import { getOwnerContext } from "@/lib/auth";
import { OnboardingClient } from "@/components/OnboardingClient";

export const dynamic = "force-dynamic";

export default async function OnboardingPage() {
  const ctx = await getOwnerContext();
  if (!ctx?.user) redirect("/login");
  if (ctx.user.role === "ADMIN" && !ctx.tenant) redirect("/admin");
  if (!ctx.tenant) redirect("/register");
  if (ctx.tenant.onboardingCompleted) redirect("/cabinet");

  return (
    <OnboardingClient
      initial={{
        name: ctx.tenant.name,
        city: ctx.tenant.city,
        address: ctx.tenant.address,
        phone: ctx.tenant.phone,
        whatsapp: ctx.tenant.whatsapp,
        instagram: ctx.tenant.instagram,
        cuisine: ctx.tenant.cuisine,
        slug: ctx.tenant.slug,
        deliveryEnabled: ctx.tenant.deliveryEnabled,
        pickupEnabled: ctx.tenant.pickupEnabled,
        dineInEnabled: ctx.tenant.dineInEnabled,
        minOrder: ctx.tenant.minOrder,
        deliveryFee: ctx.tenant.deliveryFee,
        avgPrepMinutes: ctx.tenant.avgPrepMinutes,
      }}
    />
  );
}
