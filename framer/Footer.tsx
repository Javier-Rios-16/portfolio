// Footer — pega esto en Framer
export default function Footer() {
    return (
        <footer style={{
            padding: "40px 48px",
            borderTop: "1px solid rgba(240,237,232,0.1)",
            background: "#080808",
            fontFamily: "'Inter', sans-serif",
        }}>
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 32,
            }}>
                <span style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#f0ede8",
                }}>
                    JR©
                </span>
                <span style={{ fontSize: 11, color: "#555", letterSpacing: "0.1em" }}>2024</span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <a href="mailto:javierenriquerios07@gmail.com" style={{
                    fontSize: 12,
                    color: "#555",
                    textDecoration: "none",
                }}>
                    javierenriquerios07@gmail.com
                </a>

                <div style={{ display: "flex", gap: 24 }}>
                    {["Instagram", "TikTok", "YouTube"].map((s) => (
                        <a key={s} href="#" style={{
                            fontSize: 12,
                            color: "#555",
                            textDecoration: "none",
                            fontFamily: "'Syne', sans-serif",
                            letterSpacing: "0.05em",
                        }}>
                            {s}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    )
}
