const id=process.env.MUX_TOKEN_ID, secret=process.env.MUX_TOKEN_SECRET;
export function muxConfigured(){return Boolean(id&&secret);}
async function mux(path:string,init?:RequestInit){
 const r=await fetch("https://api.mux.com"+path,{...init,headers:{Authorization:"Basic "+Buffer.from(id+":"+secret).toString("base64"),"Content-Type":"application/json",...(init?.headers||{})}});
 const j=await r.json(); if(!r.ok)throw new Error(JSON.stringify(j)); return j.data;}
export async function createDirectUpload(){return mux("/video/v1/uploads",{method:"POST",body:JSON.stringify({cors_origin:"*",new_asset_settings:{playback_policy:["public"],mp4_support:"standard"}})});}
export async function getUpload(uploadId:string){return mux("/video/v1/uploads/"+uploadId);}
export async function getAsset(assetId:string){return mux("/video/v1/assets/"+assetId);}
