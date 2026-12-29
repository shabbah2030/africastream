import Link from "next/link"; import {videos} from "@/lib/data";
export default function Shorts(){return <main style={{maxWidth:520,margin:"0 auto",padding:"32px 20px"}}><h1>Shorts</h1>
{videos.filter(v=>v.type==="short").map(v=><article key={v.id} style={{aspectRatio:"9/14",background:"linear-gradient(160deg,#176B3A,#101010 60%)",border:"1px solid #D4AF37",borderRadius:24,padding:24,marginTop:20,display:"flex",flexDirection:"column",justifyContent:"flex-end"}}>
<p style={{color:"#D4AF37",fontWeight:800}}>{v.category} • {v.views}</p><h2>{v.title}</h2><p>{v.creator}</p>
{v.businessSlug&&<Link href={`/business/${v.businessSlug}`} style={{background:"#D4AF37",color:"#101010",padding:"12px 18px",borderRadius:999,fontWeight:800,textDecoration:"none",textAlign:"center"}}>View Business</Link>}</article>)}
</main>}
