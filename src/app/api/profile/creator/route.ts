import { NextResponse } from "next/server"; import { prisma } from "@/lib/prisma"; import { currentUser } from "@/lib/auth";
export async function POST(req: Request){const user=await currentUser();
if(!user)return NextResponse.redirect(new URL("/login",req.url));
await prisma.user.update({where:{id:user.id},data:{isCreator:true}});
return NextResponse.redirect(new URL("/profile",req.url));}
