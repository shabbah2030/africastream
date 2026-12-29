"use client"; import {useState} from "react"; import Link from "next/link"; import {videos} from "@/lib/data";
export default function Feed(){const tabs=["For You","Following","Business","Trending"];const [tab,setTab]=useState("For You");const [liked,setLiked]=useState<string[]>([]);
const list=videos.filter(v=>tab==="Business"?!!v.businessSlug:true);
return <main style={{maxWidth:900,margin:"0 auto",padding:"36px 24px"}}><h1>Feed</h1>
<div style={{display:"flex",gap:10,flexWrap:"wrap"}}>{tabs.map(t=><button key={t} onClick={()=>setTab(t)} style={{padding:"10px 18px",borderRadius:999,border:"1px solid #D4AF37",background:tab===t?"#D4AF37":"transparent",color:tab===t?"#101010":"#F4F1E8",fontWeight:800,cursor:"pointer"}}>{t}</button>)}</div>
{list.map(v=><article key={v.id} style={{background:"#1a1a1a",border:"1px solid #2c2c2c",borderRadius:20,padding:24,marginTop:20}}>
<p style={{color:"#D4AF37",fontWeight:700}}>{v.category} • {v.views} views</p><h2>{v.title}</h2><p style={{color:"#b8b2a0"}}>{v.creator}</p>
<div style={{display:"flex",gap:12}}><button onClick={()=>setLiked(l=>l.includes(v.id)?l.filter(x=>x!==v.id):[...l,v.id])} style={{padding:"10px 16px",borderRadius:999,cursor:"pointer",fontWeight:700}}>{liked.includes(v.id)?"♥ Liked":"♡ Like"}</button>
{v.businessSlug&&<Link href={`/business/${v.businessSlug}`} style={{background:"#176B3A",color:"white",padding:"10px 16px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>Contact Business</Link>}</div></article>)}
</main>}
