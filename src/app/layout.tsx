import Link from "next/link";
export const metadata={title:"Africa Stream — The World Connects Here",description:"Global Business, Media, Entertainment, Connections"};
const nav:[string,string][]=[["Home","/"],["Feed","/feed"],["Shorts","/shorts"],["Business","/business"],["Dashboard","/dashboard"],["Pricing","/pricing"]];
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body style={{background:"#101010",color:"#F4F1E8",fontFamily:"Inter,system-ui,sans-serif",margin:0}}>
 <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"18px 28px",borderBottom:"1px solid #2a2a2a",position:"sticky",top:0,background:"#101010",zIndex:10,flexWrap:"wrap",gap:12}}>
  <Link href="/" style={{color:"#D4AF37",fontWeight:900,letterSpacing:2,textDecoration:"none"}}>AFRICA STREAM</Link>
  <nav style={{display:"flex",gap:18,flexWrap:"wrap"}}>{nav.map(([l,h])=><Link key={h} href={h} style={{color:"#F4F1E8",textDecoration:"none",fontWeight:600}}>{l}</Link>)}</nav>
  <Link href="/business" style={{background:"#D4AF37",color:"#101010",padding:"10px 18px",borderRadius:999,fontWeight:800,textDecoration:"none"}}>For Businesses</Link>
 </header>{children}
 <footer style={{padding:32,borderTop:"1px solid #2a2a2a",color:"#9a9585"}}>AFRICA STREAM — The World Connects Here. africastream.net</footer>
 </body></html>;
}
