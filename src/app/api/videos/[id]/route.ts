import {NextResponse} from "next/server";import {prisma} from "@/lib/prisma";
export async function GET(_:Request,{params}:{params:{id:string}}){
const v=await prisma.video.findUnique({where:{id:params.id},include:{owner:{select:{displayName:true,username:true}}}});
if(!v)return NextResponse.json({error:"Video not found"},{status:404});
return NextResponse.json({data:v});}
