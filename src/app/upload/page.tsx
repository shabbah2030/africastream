"use client";import {useState} from "react";
export default function Upload(){const [title,setTitle]=useState("");const [category,setCategory]=useState("Business");const [type,setType]=useState("SHORT");const [file,setFile]=useState<File|null>(null);const [msg,setMsg]=useState("");const [pct,setPct]=useState(0);
async function submit(e:any){e.preventDefault();if(!file){setMsg("Choose a video file first.");return;}
setMsg("Creating upload...");
const r=await fetch("/api/videos/upload",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title,category,type})});
const j=await r.json();if(!r.ok){setMsg(j.error||"Failed");return;}
const {uploadUrl,videoId}=j.data;setMsg("Uploading...");
await new Promise<void>((resolve,reject)=>{const xhr=new XMLHttpRequest();xhr.open("PUT",uploadUrl);
xhr.upload.onprogress=ev=>{if(ev.lengthComputable)setPct(Math.round(ev.loaded/ev.total*100));};
xhr.onload=()=>resolve();xhr.onerror=()=>reject(new Error("Upload failed"));xhr.send(file);});
setMsg("Processing video... this can take a minute.");
for(let i=0;i<40;i++){await new Promise(s=>setTimeout(s,5000));
const sr=await fetch(`/api/videos/${videoId}/status`);const sj=await sr.json();
if(sj.data?.status==="PUBLISHED"){setMsg("Published! Opening your video...");window.location.href=`/watch/${videoId}`;return;}}
setMsg("Still processing. Check Feed in a few minutes.");}
const inp={width:"100%",padding:14,borderRadius:12,background:"#1a1a1a",color:"white",border:"1px solid #444",marginTop:12} as const;
return <main style={{maxWidth:620,margin:"0 auto",padding:"48px 24px"}}><p style={{color:"#D4AF37",letterSpacing:3,fontWeight:800}}>CREATE</p><h1>Upload Video</h1>
<p style={{color:"#c9c4b4"}}>Shorts under 60 seconds get discovered fastest. Business videos can drive enquiries.</p>
<form onSubmit={submit}><input style={inp} placeholder="Video title" value={title} onChange={e=>setTitle(e.target.value)} required/>
<select style={inp} value={category} onChange={e=>setCategory(e.target.value)}>{["Business","Music","Food","Fashion","Tech","Travel","Sport","Property","Entertainment","Education"].map(c=><option key={c}>{c}</option>)}</select>
<select style={inp} value={type} onChange={e=>setType(e.target.value)}><option value="SHORT">Short</option><option value="LONG">Long Video</option></select>
<input style={inp} type="file" accept="video/*" onChange={e=>setFile(e.target.files?.[0]||null)} required/>
{pct>0&&<p style={{color:"#D4AF37",fontWeight:800}}>Upload {pct}%</p>}{msg&&<p style={{color:"#7fd6a4"}}>{msg}</p>}
<button style={{width:"100%",marginTop:18,background:"#D4AF37",border:0,padding:16,borderRadius:999,fontWeight:900,cursor:"pointer"}}>Publish to Africa Stream</button></form></main>}
