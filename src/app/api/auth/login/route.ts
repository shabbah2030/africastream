import { NextResponse } from "next/server"; import { z } from "zod";
import { prisma } from "@/lib/prisma"; import { verifyPassword, setSession } from "@/lib/auth";
const Body = z.object({ email: z.string().email(), password: z.string().min(1) });
export async function POST(req: Request) {
  const p = Body.safeParse(await req.json());
  if (!p.success) return NextResponse.json({ error: "Enter email and password." }, { status: 400 });
  const user = await prisma.user.findUnique({ where: { email: p.data.email } });
  if (!user?.passwordHash || !verifyPassword(p.data.password, user.passwordHash))
    return NextResponse.json({ error: "Wrong email or password." }, { status: 401 });
  setSession(user.id);
  return NextResponse.json({ data: { id: user.id, username: user.username } });
}
