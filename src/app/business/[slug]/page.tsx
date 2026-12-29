"use client"; import {useState} from "react"; import {businesses} from "@/lib/data";
export default function Profile({params}:{params:{slug:string}}){const b=businesses.find(x=>x.slug===params.slug);const [msg,setMsg]=useState("");const [sent,setSent]=useState("");
if(!b)return <main style={{padding:40}}><h1>Business not found</h1></main>;
async function enquire(type:string,item?:string){await fetch("/api/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({businessId:b!.slug,type,sourceType:item?"catalogue":"profile",message:msg||item})}).catch(()=>{});
if(type==="WHATSAPP")window.open(`https://wa.me/${b!.whatsapp}?text=${encodeURIComponent("Hi "+b!.name+", I saw you on Africa Stream. "+(item||msg))}`,"_blank");
setSent("Enquiry recorded. The business can follow up from its dashboard.");}
return <main style={{maxWidth:900,margin:"0 auto",padding:"44px 24px"}}>
<p style={{color:"#D4AF37",fontWeight:800}}>{b.tier}{b.verified?" • Verified ✓":""}</p><h1 style={{fontSize:46}}>{b.name}</h1>
<p style={{color:"#c9c4b4",fontSize:18}}>{b.category} • {b.city}, {b.province} • ★ {b.rating}</p><p style={{fontSize:18}}>{b.description}</p>
<h2 style={{marginTop:36}}>Products & Services</h2>{b.catalogue.map(i=><div key={i.name} style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:"#1a1a1a",border:"1px solid #2c2c2c",borderRadius:14,padding:18,marginTop:12}}><span><strong>{i.name}</strong><br/><span style={{color:"#D4AF37"}}>{i.price?`R${i.price.toLocaleString()}`:"Free"}</span></span><button onClick={()=>enquire("FORM",i.name)} style={{background:"#176B3A",color:"white",border:0,padding:"10px 16px",borderRadius:999,fontWeight:800,cursor:"pointer"}}>Enquire</button></div>)}
<h2 style={{marginTop:36}}>Connect</h2><textarea value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Your message..." style={{width:"100%",minHeight:90,padding:14,borderRadius:14,background:"#1a1a1a",color:"white",border:"1px solid #444"}}/>
<div style={{display:"flex",gap:12,marginTop:14,flexWrap:"wrap"}}><button onClick={()=>enquire("WHATSAPP")} style={{background:"#25D366",border:0,padding:"14px 20px",borderRadius:999,fontWeight:900,cursor:"pointer"}}>WhatsApp</button>
<a href={`tel:${b.phone}`} onClick={()=>enquire("CALL")} style={{background:"#D4AF37",color:"#101010",padding:"14px 20px",borderRadius:999,fontWeight:900,textDecoration:"none"}}>Call</a>
<button onClick={()=>enquire("FORM")} style={{background:"#F4F1E8",border:0,padding:"14px 20px",borderRadius:999,fontWeight:900,cursor:"pointer"}}>Send Enquiry</button></div>
{sent&&<p style={{color:"#7fd6a4",fontWeight:700}}>{sent}</p>}</main>}
