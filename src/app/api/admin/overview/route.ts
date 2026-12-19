import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { forbiddenResponse, getSessionUser, unauthorizedResponse } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return unauthorizedResponse();
  if (user.role !== "ADMIN") return forbiddenResponse();

  const [tenants, leads] = await Promise.all([
    db.tenant.findMany({
      include: {
        subscription: true,
        _count: { select: { orders: true, menuItems: true, guests: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    db.lead.findMany({
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
  ]);

  const metrics = {
    totalTenants: tenants.filter((t) => !t.isDemo).length,
    activeTenants: tenants.filter((t) => !t.isDemo && t.status === "ACTIVE").length,
    trialTenants: tenants.filter((t) => !t.isDemo && t.status === "TRIAL").length,
    totalLeads: leads.length,
    newLeads: leads.filter((l) => l.status === "NEW").length,
  };

  return NextResponse.json({ metrics, tenants, leads });
}
