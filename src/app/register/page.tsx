"use client"; import { useState } from "react";
export default function Register(){const [f,setF]=useState({displayName:"",username:"",email:"",password:"",city:"Johannesburg"});const [err,setErr]=useState("");
async function submit(e:any){e.preventDefault();const r=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)});
const j=await r.json(); if(!r.ok){setErr(j.error||"Failed");return;} window.location.href="/profile";}
const inp={width:"100%",padding:14,borderRadius:12,background:"#1a1a1a",color:"white",border:"1px solid #444",marginTop:12} as const;
return <main style={{maxWidth:520,margin:"0 auto",padding:"48px 24px"}}><p style={{color:"#D4AF37",letterSpacing:3,fontWeight:800}}>JOIN AFRICA STREAM</p>
<h1>Create Account — Free</h1><form onSubmit={submit}>
<input style={inp} placeholder="Full name" value={f.displayName} onChange={e=>setF({...f,displayName:e.target.value})} required/>
<input style={inp} placeholder="Username (lowercase)" value={f.username} onChange={e=>setF({...f,username:e.target.value.toLowerCase()})} required/>
<input style={inp} placeholder="Email" type="email" value={f.email} onChange={e=>setF({...f,email:e.target.value})} required/>
<input style={inp} placeholder="Password (8+ characters)" type="password" value={f.password} onChange={e=>setF({...f,password:e.target.value})} required/>
<input style={inp} placeholder="City" value={f.city} onChange={e=>setF({...f,city:e.target.value})}/>
{err&&<p style={{color:"#ff9a9a"}}>{err}</p>}
<button style={{width:"100%",marginTop:18,background:"#D4AF37",border:0,padding:16,borderRadius:999,fontWeight:900,cursor:"pointer"}}>Create Account</button></form>
<p style={{color:"#b8b2a0"}}>Already registered? <a href="/login" style={{color:"#D4AF37"}}>Login</a></p></main>}
