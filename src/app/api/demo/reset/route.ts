import { NextResponse } from "next/server";
import { resetDemoTenant } from "@/lib/tenant-seed";

export async function POST() {
  const tenant = await resetDemoTenant();
  return NextResponse.json({ ok: true, slug: tenant.slug });
}
