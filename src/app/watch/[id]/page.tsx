import {prisma} from "@/lib/prisma";export const dynamic="force-dynamic";
export default async function Watch({params}:{params:{id:string}}){
const v=await prisma.video.findUnique({where:{id:params.id},include:{owner:{select:{displayName:true,username:true}}}});
if(!v)return <main style={{padding:40}}><h1>Video not found</h1></main>;
const mp4=v.playbackUrl?.replace("stream.mux.com","stream.mux.com").replace(".m3u8","/high.mp4");
return <main style={{maxWidth:900,margin:"0 auto",padding:"40px 24px"}}>
<p style={{color:"#D4AF37",fontWeight:800}}>{v.category} • {v.type}</p><h1>{v.title}</h1>
<p style={{color:"#c9c4b4"}}>{v.owner.displayName} @{v.owner.username}</p>
{v.thumbnailUrl&&<video controls playsInline poster={v.thumbnailUrl} style={{width:"100%",borderRadius:20,background:"#000"}} src={mp4}/>}
{v.description&&<p style={{fontSize:18}}>{v.description}</p>}</main>}
