import Link from "next/link";import {videos,businesses,categories} from "@/lib/data";
const gold="#D4AF37",green="#176B3A";
export default function Home(){return <main>
<section style={{background:"radial-gradient(900px 500px at 80% 0%,rgba(212,175,55,.22),transparent),radial-gradient(800px 500px at 0% 100%,rgba(23,107,58,.35),transparent),#101010",padding:"84px 24px 64px"}}>
<div style={{maxWidth:1150,margin:"0 auto"}}>
<p style={{color:gold,letterSpacing:4,fontWeight:900}}>THE WORLD CONNECTS HERE</p>
<h1 style={{fontSize:64,lineHeight:1.03,margin:"14px 0",maxWidth:900}}>Stream Business. Create. Watch.<br/><span style={{color:gold}}>Connect. Grow Globally.</span></h1>
<p style={{color:"#e6e1d2",fontSize:21,maxWidth:760}}>Africa Stream is a global business and media network born in Africa — where creators publish, audiences watch, and businesses turn attention into enquiries.</p>
<div style={{display:"flex",gap:12,flexWrap:"wrap",margin:"32px 0"}}>
<Link href="/feed" style={{background:gold,color:"#101010",padding:"16px 28px",borderRadius:999,fontWeight:900,textDecoration:"none"}}>▶ Start Watching</Link>
<Link href="/business" style={{background:green,color:"white",padding:"16px 28px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>Discover Businesses</Link>
<Link href="/register" style={{border:"1px solid "+gold,color:"#F4F1E8",padding:"16px 28px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>Join Free</Link></div>
<div style={{display:"flex",gap:14,flexWrap:"wrap"}}>{[["Watch","Feed, Shorts & long video"],["Discover","Verified business directory"],["Connect","WhatsApp, call & enquiries"],["Grow","Catalogue, dashboard & analytics"]].map(([t,d])=>
<div key={t} style={{background:"rgba(26,26,26,.9)",border:"1px solid #333",borderTop:"3px solid "+gold,borderRadius:16,padding:18,minWidth:220,flex:1}}><strong style={{color:gold,fontSize:19}}>{t}</strong><p style={{color:"#c9c4b4",margin:"6px 0 0"}}>{d}</p></div>)}</div>
</div></section>
<section style={{maxWidth:1150,margin:"0 auto",padding:"20px 24px"}}><h2>Explore Categories</h2>
<div style={{display:"flex",gap:10,flexWrap:"wrap"}}>{categories.slice(1).map(c=><Link key={c} href="/business" style={{border:"1px solid #444",color:"#F4F1E8",padding:"10px 16px",borderRadius:999,textDecoration:"none",fontWeight:700}}>{c}</Link>)}</div></section>
<section style={{maxWidth:1150,margin:"0 auto",padding:"36px 24px"}}><h2 style={{fontSize:34}}>Trending on Africa Stream</h2>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:18}}>{videos.map(v=>
<article key={v.id} style={{background:"#1a1a1a",border:"1px solid #2c2c2c",borderRadius:18,padding:22}}>
<p style={{color:gold,fontWeight:700}}>{v.category} • {v.views} views</p><h3>{v.title}</h3><p style={{color:"#b8b2a0"}}>{v.creator}</p>
{v.businessSlug&&<Link href={`/business/${v.businessSlug}`} style={{color:"#7fd6a4",fontWeight:800}}>View Business →</Link>}</article>)}</div></section>
<section style={{maxWidth:1150,margin:"0 auto",padding:"20px 24px 44px"}}><h2 style={{fontSize:34}}>Featured Businesses</h2>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:18}}>{businesses.slice(0,3).map(b=>
<article key={b.slug} style={{background:"#16241b",border:"1px solid "+green,borderRadius:18,padding:22}}>
<h3>{b.name} {b.verified?"✓":""}</h3><p style={{color:"#c9c4b4"}}>{b.category} • {b.city} • ★ {b.rating}</p><p>{b.description}</p>
<Link href={`/business/${b.slug}`} style={{color:gold,fontWeight:800}}>Connect →</Link></article>)}</div></section>
<section style={{background:"#16241b",borderTop:"1px solid "+green,borderBottom:"1px solid "+green,padding:"52px 24px"}}>
<div style={{maxWidth:900,margin:"0 auto",textAlign:"center"}}><p style={{color:gold,letterSpacing:3,fontWeight:900}}>FOUNDING OFFER</p>
<h2 style={{fontSize:38}}>First 100 businesses: 3 months free</h2>
<p style={{color:"#e6e1d2",fontSize:18}}>Verified profile, catalogue, WhatsApp enquiries and a dashboard that proves your Weekly Commercial Connections.</p>
<Link href="/pricing" style={{display:"inline-block",marginTop:16,background:gold,color:"#101010",padding:"15px 28px",borderRadius:999,fontWeight:900,textDecoration:"none"}}>Claim Founding Offer</Link></div></section>
</main>}
