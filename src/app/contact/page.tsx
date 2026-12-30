const p = { color: "#d8d3c4", fontSize: 17, lineHeight: 1.7 } as const;
export default function Page() {
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "52px 24px" }}>
      <p style={{ color: "#D4AF37", letterSpacing: 3, fontWeight: 900 }}>AFRICA STREAM</p>
      <h1 style={{ fontSize: 44 }}>Contact Us</h1>
      <p style={p}>{`Business enquiries, partnerships, verification help and support: reach us through your business dashboard, or email hello@africastream.net.`}</p>
      <p style={p}>{`Africa Stream, Johannesburg, South Africa.`}</p>
      <p style={p}>{`Powered by Effective IT, effectiveit.co.za.`}</p>
    </main>
  );
}
