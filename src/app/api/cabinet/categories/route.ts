import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getOwnerContext, unauthorizedResponse } from "@/lib/auth";
import { categorySchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

export async function GET() {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  const categories = await db.category.findMany({
    where: { tenantId: ctx.tenant.id },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });

  return NextResponse.json({ categories });
}

export async function POST(request: Request) {
  const ctx = await getOwnerContext();
  if (!ctx?.user) return unauthorizedResponse();
  if (!ctx.tenant) return NextResponse.json({ error: "Заведение не найдено" }, { status: 404 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Проверьте название категории." },
      { status: 400 }
    );
  }

  const category = await db.category.create({
    data: {
      tenantId: ctx.tenant.id,
      name: parsed.data.name,
      sortOrder: parsed.data.sortOrder,
    },
  });

  return NextResponse.json({ category }, { status: 201 });
}
