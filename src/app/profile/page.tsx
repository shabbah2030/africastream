import { currentUser } from "@/lib/auth"; import { prisma } from "@/lib/prisma";
export const dynamic="force-dynamic";
export default async function Profile(){const user=await currentUser();
if(!user)return <main style={{maxWidth:640,margin:"0 auto",padding:"48px 24px"}}><h1>Your Profile</h1>
<p style={{color:"#c9c4b4"}}>Please login or create an account.</p>
<p><a href="/register" style={{background:"#D4AF37",color:"#101010",padding:"12px 20px",borderRadius:999,fontWeight:900,textDecoration:"none"}}>Create Account</a>{" "}
<a href="/login" style={{color:"#D4AF37",fontWeight:800}}>Login</a></p></main>;
const [likes,follows,comments]=await Promise.all([
 prisma.engagement.count({where:{userId:user.id,type:"like"}}),
 prisma.follow.count({where:{followerId:user.id}}),
 prisma.comment.count({where:{userId:user.id}})]);
return <main style={{maxWidth:800,margin:"0 auto",padding:"48px 24px"}}>
<p style={{color:"#D4AF37",letterSpacing:3,fontWeight:800}}>{user.isCreator?"CREATOR":"MEMBER"}</p>
<h1 style={{fontSize:44}}>{user.displayName}</h1><p style={{color:"#c9c4b4"}}>@{user.username} • {user.city||"South Africa"}</p>
<div style={{display:"flex",gap:16,margin:"28px 0"}}>{[["Likes",likes],["Following",follows],["Comments",comments]].map(([l,v])=>
<div key={l as string} style={{background:"#1a1a1a",border:"1px solid #2c2c2c",borderRadius:16,padding:20,minWidth:130}}><p style={{color:"#b8b2a0",margin:0}}>{l}</p><p style={{fontSize:32,color:"#D4AF37",fontWeight:900,margin:"4px 0"}}>{v}</p></div>)}</div>
<form action="/api/profile/creator" method="post"><button style={{background:"#176B3A",color:"white",border:0,padding:"14px 22px",borderRadius:999,fontWeight:900,cursor:"pointer"}}>{user.isCreator?"Creator Account Active ✓":"Become a Creator"}</button></form>
<form action="/api/auth/logout" method="post" style={{marginTop:14}}><button style={{background:"transparent",color:"#F4F1E8",border:"1px solid #555",padding:"12px 20px",borderRadius:999,fontWeight:700,cursor:"pointer"}}>Logout</button></form>
</main>}
