import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { businesses } from "@/lib/data";
const Body = z.object({ businessId: z.string(), type: z.enum(["WHATSAPP","CALL","FORM"]),
  sourceType: z.string(), sourceId: z.string().optional(), message: z.string().max(1000).optional() });
async function ensureBusiness(slug: string) {
  const seed = businesses.find(b => b.slug === slug);
  if (!seed) return null;
  const owner = await prisma.user.upsert({ where: { email: "owner@africastream.net" },
    update: {}, create: { email: "owner@africastream.net", username: "africastream", displayName: "Africa Stream", isCreator: true } });
  return prisma.business.upsert({ where: { slug }, update: {},
    create: { ownerId: owner.id, name: seed.name, slug, category: seed.category, city: seed.city,
      province: seed.province, description: seed.description, verified: seed.verified,
      whatsappE164: seed.whatsapp, phoneE164: seed.phone } });
}
export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  try {
    const business = await ensureBusiness(parsed.data.businessId);
    if (!business) return NextResponse.json({ error: "Business not found" }, { status: 404 });
    const enquiry = await prisma.enquiry.create({ data: { businessId: business.id, type: parsed.data.type,
      sourceType: parsed.data.sourceType, sourceId: parsed.data.sourceId, message: parsed.data.message } });
    return NextResponse.json({ data: enquiry });
  } catch (e) {
    return NextResponse.json({ error: "Database not ready. Add Neon in Vercel Storage.", detail: String(e) }, { status: 503 });
  }
}
export async function GET() {
  try {
    const enquiries = await prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 100,
      include: { business: { select: { name: true, slug: true } } } });
    return NextResponse.json({ data: enquiries });
  } catch { return NextResponse.json({ data: [], error: "Database not ready" }); }
}
