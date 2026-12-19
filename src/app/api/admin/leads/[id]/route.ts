import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { forbiddenResponse, getSessionUser, unauthorizedResponse } from "@/lib/auth";
import { adminUpdateLeadSchema } from "@/lib/validators";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return unauthorizedResponse();
  if (user.role !== "ADMIN") return forbiddenResponse();

  const { id } = await params;
  const existing = await db.lead.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return NextResponse.json({ error: "Лид не найден" }, { status: 404 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 });
  }

  const parsed = adminUpdateLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Некорректные данные" }, { status: 400 });
  }

  const lead = await db.lead.update({
    where: { id },
    data: {
      ...(parsed.data.status ? { status: parsed.data.status } : {}),
      ...(parsed.data.notes !== undefined ? { notes: parsed.data.notes } : {}),
    },
  });

  return NextResponse.json({ lead });
}
