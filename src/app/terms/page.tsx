const p = { color: "#d8d3c4", fontSize: 17, lineHeight: 1.7 } as const;
export default function Page() {
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "52px 24px" }}>
      <p style={{ color: "#D4AF37", letterSpacing: 3, fontWeight: 900 }}>AFRICA STREAM</p>
      <h1 style={{ fontSize: 44 }}>Terms and Conditions</h1>
      <p style={p}>{`By using Africa Stream you agree to these terms. You must provide accurate account and business information and keep your login details secure.`}</p>
      <p style={p}>{`Creators retain ownership of their content and grant Africa Stream a licence to host, stream and promote it on the platform. Content must be lawful, original or properly licensed, and must not infringe the rights of others.`}</p>
      <p style={p}>{`Businesses are responsible for the accuracy of their listings, catalogue prices and offers, and for honouring enquiries and transactions made with customers.`}</p>
      <p style={p}>{`Paid tiers renew monthly unless cancelled. Founding offers apply to the first 100 qualifying businesses. Africa Stream may suspend accounts that abuse the platform, mislead users, or violate these terms.`}</p>
      <p style={p}>{`These terms are governed by the laws of South Africa. For questions, contact us via the Contact page. Last updated: December 2026.`}</p>
    </main>
  );
}
