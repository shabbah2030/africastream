import Link from "next/link";import BackToTop from "@/components/BackToTop";
export const metadata={title:"Africa Stream — The World Connects Here",description:"Global Business, Media, Entertainment, Connections. Stream Business. Create. Watch. Connect. Grow Globally."};
const nav:[string,string][]=[["Home","/"],["Feed","/feed"],["Shorts","/shorts"],["Business","/business"],["Upload","/upload"],["Dashboard","/dashboard"],["Pricing","/pricing"],["About","/about"]];
const foot:[string,string][]=[["About Us","/about"],["Terms & Conditions","/terms"],["Privacy Policy","/privacy"],["Policies","/policies"],["Contact","/contact"],["Pricing","/pricing"],["Business Directory","/business"],["Create Account","/register"]];
export default function RootLayout({children}:{children:React.ReactNode}){
return <html lang="en"><body style={{background:"#101010",color:"#F4F1E8",fontFamily:"Inter,system-ui,sans-serif",margin:0}}>
<header style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 28px",borderBottom:"1px solid #2a2a2a",position:"sticky",top:0,background:"rgba(16,16,16,.96)",zIndex:10,flexWrap:"wrap",gap:12}}>
<Link href="/" style={{textDecoration:"none",display:"flex",alignItems:"center",gap:10}}>
<span style={{width:38,height:38,borderRadius:"50%",background:"conic-gradient(#D4AF37,#176B3A,#D4AF37)",display:"inline-flex",alignItems:"center",justifyContent:"center",color:"#101010",fontWeight:900}}>▶</span>
<span style={{color:"#D4AF37",fontWeight:900,letterSpacing:2}}>AFRICA STREAM</span></Link>
<nav style={{display:"flex",gap:16,flexWrap:"wrap"}}>{nav.map(([l,h])=><Link key={h} href={h} style={{color:"#F4F1E8",textDecoration:"none",fontWeight:600,fontSize:15}}>{l}</Link>)}</nav>
<span style={{display:"flex",gap:10}}><Link href="/login" style={{color:"#F4F1E8",padding:"10px 16px",fontWeight:700,textDecoration:"none"}}>Login</Link>
<Link href="/register" style={{background:"#D4AF37",color:"#101010",padding:"10px 18px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>Join Free</Link></span>
</header>{children}
<footer style={{padding:"44px 28px 30px",borderTop:"1px solid #2a2a2a",background:"#0b0b0b"}}>
<div style={{maxWidth:1150,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:28}}>
<div><p style={{color:"#D4AF37",fontWeight:900,letterSpacing:2}}>AFRICA STREAM</p>
<p style={{color:"#b8b2a0"}}>The World Connects Here.<br/>Global Business, Media, Entertainment, Connections.</p>
<p style={{color:"#b8b2a0"}}>Johannesburg, South Africa<br/>africastream.net</p></div>
<div><p style={{fontWeight:800}}>Company & Legal</p>{foot.map(([l,h])=><p key={h+l} style={{margin:"8px 0"}}><Link href={h} style={{color:"#c9c4b4",textDecoration:"none"}}>{l}</Link></p>)}</div>
<div><p style={{fontWeight:800}}>For Businesses</p>
<p style={{color:"#b8b2a0"}}>First 100 founding businesses get 3 months of Stream Business free.</p>
<Link href="/pricing" style={{color:"#7fd6a4",fontWeight:800}}>See Pricing →</Link></div>
</div>
<div style={{maxWidth:1150,margin:"28px auto 0",paddingTop:20,borderTop:"1px solid #222",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:12,color:"#9a9585"}}>
<span>© 2026 Africa Stream. All rights reserved.</span>
<span>Powered by <a href="https://effectiveit.co.za" target="_blank" rel="noopener noreferrer" style={{color:"#D4AF37",fontWeight:800,textDecoration:"none"}}>Effective IT</a></span>
</div></footer><BackToTop/></body></html>}
