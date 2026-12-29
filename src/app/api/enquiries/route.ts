import { NextResponse } from "next/server";
import { z } from "zod";
// StreamConnect: log click/enquiry BEFORE WhatsApp redirect so attribution works.
const Body = z.object({ businessId:z.string(), type:z.enum(["WHATSAPP","CALL","FORM"]),
  sourceType:z.string(), sourceId:z.string().optional(), message:z.string().max(1000).optional() });
export async function POST(req:Request){
  const parsed = Body.safeParse(await req.json());
  if(!parsed.success) return NextResponse.json({error:parsed.error.flatten()},{status:400});
  // TODO Phase 1: prisma.enquiry.create + dedupe 1/user/business/hour
  return NextResponse.json({data:{...parsed.data,status:"NEW"}},{status:201});
}
