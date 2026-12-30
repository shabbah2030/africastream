import {NextResponse} from "next/server";import {prisma} from "@/lib/prisma";import {getUpload,getAsset} from "@/lib/mux";
export async function GET(_:Request,{params}:{params:{id:string}}){
const video=await prisma.video.findUnique({where:{id:params.id}});
if(!video)return NextResponse.json({error:"Not found"},{status:404});
if(video.status==="PUBLISHED")return NextResponse.json({data:video});
try{let assetId=video.providerAssetId||"";
if(assetId.startsWith("upload:")){const up=await getUpload(assetId.slice(7));if(!up.asset_id)return NextResponse.json({data:{status:"UPLOADING"}});assetId=up.asset_id;}
const asset=await getAsset(assetId);
if(asset.status==="ready"&&asset.playback_ids?.[0]){const pid=asset.playback_ids[0].id;
const updated=await prisma.video.update({where:{id:video.id},data:{providerAssetId:assetId,playbackUrl:`https://stream.mux.com/${pid}.m3u8`,thumbnailUrl:`https://image.mux.com/${pid}/thumbnail.jpg`,durationS:asset.duration?Math.round(asset.duration):null,status:"PUBLISHED",publishedAt:new Date()}});
return NextResponse.json({data:updated});}
return NextResponse.json({data:{status:"PROCESSING"}});}catch(e){return NextResponse.json({data:{status:"PROCESSING"},detail:String(e)});}}
