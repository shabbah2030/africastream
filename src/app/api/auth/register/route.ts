import { NextResponse } from "next/server"; import { z } from "zod";
import { prisma } from "@/lib/prisma"; import { hashPassword, setSession } from "@/lib/auth";
const Body = z.object({ displayName: z.string().min(2), username: z.string().min(3).regex(/^[a-z0-9_]+$/),
  email: z.string().email(), password: z.string().min(8), city: z.string().optional() });
export async function POST(req: Request) {
  const p = Body.safeParse(await req.json());
  if (!p.success) return NextResponse.json({ error: "Check fields. Username lowercase letters/numbers, password 8+ chars." }, { status: 400 });
  const exists = await prisma.user.findFirst({ where: { OR: [{ email: p.data.email }, { username: p.data.username }] } });
  if (exists) return NextResponse.json({ error: "Email or username already taken." }, { status: 409 });
  const user = await prisma.user.create({ data: { displayName: p.data.displayName, username: p.data.username,
    email: p.data.email, city: p.data.city, passwordHash: hashPassword(p.data.password) } });
  setSession(user.id);
  return NextResponse.json({ data: { id: user.id, username: user.username } });
}
