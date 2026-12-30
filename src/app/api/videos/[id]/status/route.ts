import {NextResponse} from "next/server";import {prisma} from "@/lib/prisma";import {syncVideo} from "@/lib/syncVideo";
export async function GET(_:Request,{params}:{params:{id:string}}){
const video=await prisma.video.findUnique({where:{id:params.id}});
if(!video)return NextResponse.json({error:"Not found"},{status:404});
const synced=await syncVideo(video);
return NextResponse.json({data:{status:synced.status}});}
