"use client"; import {useState} from "react"; import Link from "next/link"; import {businesses,categories} from "@/lib/data";
export default function Business(){const [q,setQ]=useState("");const [cat,setCat]=useState("All");
const list=businesses.filter(b=>(cat==="All"||b.category===cat)&&(b.name+b.city+b.category).toLowerCase().includes(q.toLowerCase()));
return <main style={{maxWidth:1150,margin:"0 auto",padding:"40px 24px"}}><h1>Business Directory</h1><p style={{color:"#c9c4b4"}}>Discover verified African businesses. Watch. Discover. Connect. Grow.</p>
<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search businesses, cities, categories..." style={{width:"100%",padding:16,borderRadius:14,border:"1px solid #444",background:"#1a1a1a",color:"white",fontSize:16,margin:"18px 0"}}/>
<div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{categories.map(c=><button key={c} onClick={()=>setCat(c)} style={{padding:"8px 14px",borderRadius:999,cursor:"pointer",fontWeight:700,background:cat===c?"#D4AF37":"#222",color:cat===c?"#101010":"#F4F1E8",border:"1px solid #444"}}>{c}</button>)}</div>
<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))",gap:18,marginTop:24}}>{list.map(b=><article key={b.slug} style={{background:"#1a1a1a",border:"1px solid #2c2c2c",borderRadius:18,padding:22}}>
<p style={{color:"#D4AF37",fontWeight:800}}>{b.tier}{b.verified?" • Verified ✓":""}</p><h2>{b.name}</h2><p style={{color:"#b8b2a0"}}>{b.category} • {b.city}, {b.province} • ★ {b.rating}</p><p>{b.description}</p>
<Link href={`/business/${b.slug}`} style={{color:"#7fd6a4",fontWeight:800}}>View Profile & Connect →</Link></article>)}</div>
{list.length===0&&<p>No businesses found. Try another search.</p>}</main>}
