import { NextResponse } from "next/server"; import { z } from "zod";
import { prisma } from "@/lib/prisma"; import { currentUser } from "@/lib/auth";
const Body = z.object({ action: z.enum(["like","save","follow","comment"]),
  videoId: z.string().optional(), followeeType: z.string().optional(), followeeId: z.string().optional(),
  body: z.string().max(500).optional() });
export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Please login first." }, { status: 401 });
  const p = Body.safeParse(await req.json());
  if (!p.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const d = p.data;
  if (d.action === "comment" && d.videoId && d.body) {
    const c = await prisma.comment.create({ data: { userId: user.id, videoId: d.videoId, body: d.body } });
    return NextResponse.json({ data: c });
  }
  if (d.action === "follow" && d.followeeType && d.followeeId) {
    const f = await prisma.follow.upsert({ where: { followerId_followeeType_followeeId:
      { followerId: user.id, followeeType: d.followeeType, followeeId: d.followeeId } },
      update: {}, create: { followerId: user.id, followeeType: d.followeeType, followeeId: d.followeeId } });
    return NextResponse.json({ data: f });
  }
  if ((d.action === "like" || d.action === "save") && d.videoId) {
    const e = await prisma.engagement.upsert({ where: { userId_videoId_type:
      { userId: user.id, videoId: d.videoId, type: d.action } }, update: {},
      create: { userId: user.id, videoId: d.videoId, type: d.action } });
    return NextResponse.json({ data: e });
  }
  return NextResponse.json({ error: "Missing fields" }, { status: 400 });
}
