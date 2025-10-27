export default function Home() {
  return (
    <main
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFF8F0",
        color: "#3A2C23",
        fontFamily: "Inter, sans-serif",
        textAlign: "center",
        padding: "0 2rem",
      }}
    >
      <h1 style={{ fontSize: "2.75rem", color: "#C46C4E" }}>AdSouq Studio</h1>
      <p style={{ fontSize: "1.25rem", marginTop: "1rem", color: "#7A6A54" }}>
        Arabic Ads — Simple, Beautiful, Affordable.
      </p>
      <p style={{ marginTop: "2rem", fontSize: "1rem", color: "#7A6A54" }}>
        Coming Soon 🌙
      </p>
    </main>
  );
}
