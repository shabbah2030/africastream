"use client"; import { useState } from "react";
export default function Login(){const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [err,setErr]=useState("");
async function submit(e:any){e.preventDefault();const r=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});
const j=await r.json(); if(!r.ok){setErr(j.error||"Failed");return;} window.location.href="/profile";}
const inp={width:"100%",padding:14,borderRadius:12,background:"#1a1a1a",color:"white",border:"1px solid #444",marginTop:12} as const;
return <main style={{maxWidth:520,margin:"0 auto",padding:"48px 24px"}}><p style={{color:"#D4AF37",letterSpacing:3,fontWeight:800}}>WELCOME BACK</p><h1>Login</h1>
<form onSubmit={submit}><input style={inp} placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required/>
<input style={inp} placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
{err&&<p style={{color:"#ff9a9a"}}>{err}</p>}
<button style={{width:"100%",marginTop:18,background:"#D4AF37",border:0,padding:16,borderRadius:999,fontWeight:900,cursor:"pointer"}}>Login</button></form>
<p style={{color:"#b8b2a0"}}>New here? <a href="/register" style={{color:"#D4AF37"}}>Create account</a></p></main>}
