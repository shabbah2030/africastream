const p = { color: "#d8d3c4", fontSize: 17, lineHeight: 1.7 } as const;
export default function Page() {
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "52px 24px" }}>
      <p style={{ color: "#D4AF37", letterSpacing: 3, fontWeight: 900 }}>AFRICA STREAM</p>
      <h1 style={{ fontSize: 44 }}>About Africa Stream</h1>
      <p style={p}>{`Africa Stream is a global business and media network born in Africa. Our promise: The World Connects Here.`}</p>
      <p style={p}>{`We combine streaming video, a verified business directory, and StreamConnect enquiries so creators get discovered, audiences get entertained, and businesses turn attention into real commercial connections.`}</p>
      <p style={p}>{`Stream Business. Create. Watch. Connect. Grow Globally.`}</p>
      <p style={p}>{`Africa Stream is proudly powered by Effective IT.`}</p>
    </main>
  );
}
