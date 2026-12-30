import {NextResponse} from "next/server";import {z} from "zod";
import {prisma} from "@/lib/prisma";import {currentUser} from "@/lib/auth";import {createDirectUpload,muxConfigured} from "@/lib/mux";
const Body=z.object({title:z.string().min(3),description:z.string().max(500).optional(),category:z.string(),type:z.enum(["SHORT","LONG"])});
export async function POST(req:Request){const user=await currentUser();
if(!user)return NextResponse.json({error:"Please login first."},{status:401});
if(!muxConfigured())return NextResponse.json({error:"Mux keys missing in Vercel."},{status:503});
const p=Body.safeParse(await req.json());if(!p.success)return NextResponse.json({error:"Check title/category."},{status:400});
const upload=await createDirectUpload();
const video=await prisma.video.create({data:{ownerId:user.id,title:p.data.title,description:p.data.description,category:p.data.category,type:p.data.type,providerAssetId:"upload:"+upload.id,status:"PROCESSING"}});
return NextResponse.json({data:{videoId:video.id,uploadUrl:upload.url,uploadId:upload.id}});}
