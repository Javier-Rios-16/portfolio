// Marquee Strip — pega esto en Framer
import { motion } from "framer-motion"

const items = [
    "Havas Agency", "El Almendro", "Svenson", "OMODA",
    "DJI Osmo Pocket 3", "After Effects", "Motion Graphics", "Madrid",
]

export default function MarqueeStrip() {
    const repeated = [...items, ...items]

    return (
        <div style={{
            overflow: "hidden",
            borderTop: "1px solid rgba(240,237,232,0.1)",
            borderBottom: "1px solid rgba(240,237,232,0.1)",
            padding: "18px 0",
            background: "#080808",
        }}>
            <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                style={{
                    display: "flex",
                    gap: 0,
                    whiteSpace: "nowrap",
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#666",
                }}
            >
                {repeated.map((item, i) => (
                    <span key={i} style={{ paddingRight: 32 }}>
                        {item} <span style={{ opacity: 0.4 }}>—</span>&ensp;
                    </span>
                ))}
            </motion.div>
        </div>
    )
}
