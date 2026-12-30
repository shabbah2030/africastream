import Link from "next/link";import {prisma} from "@/lib/prisma";import {videos} from "@/lib/data";import {syncVideo} from "@/lib/syncVideo";
export const dynamic="force-dynamic";
export default async function Feed(){let mine:any[]=[];
try{const pending=await prisma.video.findMany({where:{status:"PROCESSING"},take:10});
for(const p of pending)await syncVideo(p);
mine=await prisma.video.findMany({where:{status:"PUBLISHED"},orderBy:{publishedAt:"desc"},take:20,include:{owner:{select:{displayName:true}}}});}catch{}
return <main style={{maxWidth:900,margin:"0 auto",padding:"36px 24px"}}><h1>Feed</h1>
<p><Link href="/upload" style={{background:"#D4AF37",color:"#101010",padding:"12px 20px",borderRadius:999,fontWeight:900,textDecoration:"none"}}>+ Upload Video</Link></p>
{mine.map(v=><article key={v.id} style={{background:"#16241b",border:"1px solid #176B3A",borderRadius:20,padding:20,marginTop:20}}>
{v.thumbnailUrl&&<img src={v.thumbnailUrl} alt="" style={{width:"100%",borderRadius:14}}/>}
<p style={{color:"#D4AF37",fontWeight:700}}>{v.category} • Creator Upload</p><h2>{v.title}</h2><p style={{color:"#b8b2a0"}}>{v.owner.displayName}</p>
<Link href={`/watch/${v.id}`} style={{color:"#7fd6a4",fontWeight:800}}>Watch →</Link></article>)}
{videos.map(v=><article key={v.id} style={{background:"#1a1a1a",border:"1px solid #2c2c2c",borderRadius:20,padding:24,marginTop:20}}>
<p style={{color:"#D4AF37",fontWeight:700}}>{v.category} • {v.views} views</p><h2>{v.title}</h2><p style={{color:"#b8b2a0"}}>{v.creator}</p>
{v.businessSlug&&<Link href={`/business/${v.businessSlug}`} style={{background:"#176B3A",color:"white",padding:"10px 16px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>Contact Business</Link>}</article>)}
</main>}
