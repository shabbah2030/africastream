const p = { color: "#d8d3c4", fontSize: 17, lineHeight: 1.7 } as const;
export default function Page() {
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "52px 24px" }}>
      <p style={{ color: "#D4AF37", letterSpacing: 3, fontWeight: 900 }}>AFRICA STREAM</p>
      <h1 style={{ fontSize: 44 }}>Privacy Policy</h1>
      <p style={p}>{`We collect account details, business listing information, content you upload, and enquiry details so we can operate Africa Stream, connect customers to businesses, and improve the service.`}</p>
      <p style={p}>{`We process personal information in line with South Africa's Protection of Personal Information Act (POPIA). We do not sell personal information.`}</p>
      <p style={p}>{`Enquiry details are shared with the business you contact. Video and analytics providers process data on our behalf to deliver streaming and measure performance.`}</p>
      <p style={p}>{`You may request access to, correction of, or deletion of your personal information via the Contact page. Last updated: December 2026.`}</p>
    </main>
  );
}
