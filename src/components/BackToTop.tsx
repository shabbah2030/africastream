"use client";
export default function BackToTop(){
return <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="Back to top" title="Back to top"
style={{position:"fixed",right:22,bottom:22,width:56,height:56,borderRadius:"50%",background:"#D4AF37",color:"#101010",border:"2px solid #176B3A",fontSize:26,fontWeight:900,cursor:"pointer",zIndex:9999,boxShadow:"0 8px 24px rgba(0,0,0,.6)"}}>↑</button>}
