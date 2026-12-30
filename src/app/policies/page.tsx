const p = { color: "#d8d3c4", fontSize: 17, lineHeight: 1.7 } as const;
export default function Page() {
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "52px 24px" }}>
      <p style={{ color: "#D4AF37", letterSpacing: 3, fontWeight: 900 }}>AFRICA STREAM</p>
      <h1 style={{ fontSize: 44 }}>Our Policies</h1>
      <p style={p}>{`Community Policy: No hate speech, harassment, scams, misleading claims, or illegal content. Verified businesses must keep listings accurate.`}</p>
      <p style={p}>{`Content Policy: Upload only content you own or are licensed to use. We may remove content and suspend repeat infringers.`}</p>
      <p style={p}>{`Refund Policy: Subscription fees are generally non-refundable once a billing period has started, except where required by law or where we failed to provide the paid service.`}</p>
      <p style={p}>{`Cookie Policy: We use essential cookies for login and security, and analytics cookies to understand usage and improve Africa Stream.`}</p>
    </main>
  );
}
