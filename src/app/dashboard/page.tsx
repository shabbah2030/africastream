import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
export default async function Dashboard() {
  let enquiries: any[] = []; let dbError = "";
  try { enquiries = await prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 100,
    include: { business: { select: { name: true } } } }); }
  catch { dbError = "Database not connected yet. Add Neon Postgres in Vercel Storage, then redeploy."; }
  const counts = { total: enquiries.length,
    whatsapp: enquiries.filter(e => e.type === "WHATSAPP").length,
    form: enquiries.filter(e => e.type === "FORM").length,
    call: enquiries.filter(e => e.type === "CALL").length };
  return <main style={{maxWidth:1000,margin:"0 auto",padding:"44px 24px"}}>
    <p style={{color:"#D4AF37",letterSpacing:3,fontWeight:800}}>STREAMCONNECT</p>
    <h1 style={{fontSize:44}}>Business Dashboard</h1>
    <p style={{color:"#c9c4b4"}}>Weekly Commercial Connections — every enquiry, attributed.</p>
    {dbError && <p style={{background:"#3a2a10",border:"1px solid #D4AF37",padding:16,borderRadius:14}}>{dbError}</p>}
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:16,margin:"26px 0"}}>
      {[["Total Enquiries",counts.total],["WhatsApp",counts.whatsapp],["In-app Forms",counts.form],["Calls",counts.call]].map(([l,v]) =>
      <div key={l as string} style={{background:"#1a1a1a",border:"1px solid #2c2c2c",borderRadius:18,padding:22}}>
        <p style={{color:"#b8b2a0",margin:0}}>{l}</p><p style={{fontSize:38,color:"#D4AF37",fontWeight:900,margin:"6px 0"}}>{v}</p></div>)}
    </div>
    <h2>Enquiries Inbox</h2>
    {enquiries.length===0 && !dbError && <p style={{color:"#b8b2a0"}}>No enquiries yet. Open a business profile and send a test enquiry.</p>}
    {enquiries.map(e => <article key={e.id} style={{background:"#1a1a1a",border:"1px solid #2c2c2c",borderRadius:16,padding:18,marginTop:12}}>
      <strong>{e.business.name}</strong> <span style={{color:"#7fd6a4",fontWeight:800}}>{e.type}</span>
      <span style={{color:"#b8b2a0"}}> • {e.sourceType} • {new Date(e.createdAt).toLocaleString("en-ZA")} • {e.status}</span>
      {e.message && <p style={{margin:"8px 0 0"}}>{e.message}</p>}</article>)}
  </main>;
}
