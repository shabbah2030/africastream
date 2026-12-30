"use client";import {useEffect,useState} from "react";
export default function BackToTop(){const [show,setShow]=useState(false);
useEffect(()=>{const f=()=>setShow(window.scrollY>400);window.addEventListener("scroll",f);return ()=>window.removeEventListener("scroll",f);},[]);
if(!show)return null;
return <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="Back to top"
style={{position:"fixed",right:22,bottom:22,width:52,height:52,borderRadius:"50%",background:"#D4AF37",color:"#101010",border:"2px solid #176B3A",fontSize:24,fontWeight:900,cursor:"pointer",zIndex:50,boxShadow:"0 8px 24px rgba(0,0,0,.5)"}}>↑</button>}
