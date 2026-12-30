"use client";
import {useEffect,useState} from "react";
import MuxPlayer from "@mux/mux-player-react";
export default function Watch({params}:{params:{id:string}}){
const [v,setV]=useState<any>(null);const [err,setErr]=useState("");
useEffect(()=>{fetch(`/api/videos/${params.id}`).then(r=>r.json()).then(j=>{if(j.data)setV(j.data);else setErr(j.error||"Not found");});},[params.id]);
if(err)return <main style={{padding:40}}><h1>{err}</h1></main>;
if(!v)return <main style={{padding:40}}><p>Loading...</p></main>;
const playbackId=v.playbackUrl?.split("/").pop()?.replace(".m3u8","");
return <main style={{maxWidth:900,margin:"0 auto",padding:"40px 24px"}}>
<p style={{color:"#D4AF37",fontWeight:800}}>{v.category} • {v.type}</p><h1>{v.title}</h1>
<p style={{color:"#c9c4b4"}}>{v.owner.displayName} @{v.owner.username}</p>
{playbackId&&<MuxPlayer playbackId={playbackId} metadata={{video_title:v.title}} style={{width:"100%",borderRadius:20,overflow:"hidden"}}/>}
{v.description&&<p style={{fontSize:18}}>{v.description}</p>}</main>}
