import {prisma} from "@/lib/prisma";import {getUpload,getAsset} from "@/lib/mux";
export async function syncVideo(video:any){
 if(video.status==="PUBLISHED")return video;
 try{let assetId=video.providerAssetId||"";
 if(assetId.startsWith("upload:")){const up=await getUpload(assetId.slice(7));if(!up.asset_id)return video;assetId=up.asset_id;}
 if(!assetId)return video;
 const asset=await getAsset(assetId);
 if(asset.status==="ready"&&asset.playback_ids?.[0]){const pid=asset.playback_ids[0].id;
  return await prisma.video.update({where:{id:video.id},data:{providerAssetId:assetId,status:"PUBLISHED",playbackUrl:"https://stream.mux.com/"+pid+".m3u8",thumbnailUrl:"https://image.mux.com/"+pid+"/thumbnail.jpg",publishedAt:new Date()}});}
 }catch{}
 return video;}
