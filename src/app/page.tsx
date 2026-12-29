export default function Home(){
  return <main style={{padding:"64px 24px",maxWidth:1100,margin:"0 auto"}}>
    <p style={{color:"#D4AF37",letterSpacing:3,fontWeight:800}}>AFRICA STREAM</p>
    <h1 style={{fontSize:56,lineHeight:1.05}}>Stream Business. Create. Watch.<br/>Connect. Grow Globally.</h1>
    <p style={{color:"#c9c4b4",fontSize:20}}>The World Connects Here. Global Business • Media • Entertainment • Connections</p>
    <div style={{display:"flex",gap:12,marginTop:32}}>
      <a href="/register" style={{background:"#D4AF37",color:"#101010",padding:"14px 22px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>Create Account — Free</a>
      <a href="/business" style={{border:"1px solid #176B3A",color:"#F4F1E8",padding:"14px 22px",borderRadius:999,fontWeight:700,textDecoration:"none"}}>For Businesses</a>
    </div>
  </main>;
}
