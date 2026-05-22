// Hero Section — pega esto en Framer: Assets → Code → + → pega y guarda
import { motion } from "framer-motion"

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
})

export default function Hero() {
    return (
        <section style={{
            minHeight: "100vh",
            background: "#080808",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "0 48px 80px",
            position: "relative",
            fontFamily: "'Syne', sans-serif",
        }}>
            <motion.span {...fadeUp(0.1)} style={{
                fontSize: 11,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#999",
                marginBottom: 24,
                display: "block",
            }}>
                Madrid, Spain · 2024
            </motion.span>

            <div style={{ overflow: "hidden" }}>
                <motion.h1 {...fadeUp(0.2)} style={{
                    fontSize: "clamp(80px, 13vw, 200px)",
                    fontWeight: 800,
                    lineHeight: 0.9,
                    letterSpacing: "-0.03em",
                    color: "#f0ede8",
                    margin: 0,
                }}>
                    Content<br />
                    <span>Creator</span>
                    <span style={{ fontSize: "0.45em", verticalAlign: "super", color: "#d4a853" }}>®</span>
                </motion.h1>
            </div>

            <motion.p {...fadeUp(0.35)} style={{
                marginTop: 32,
                fontSize: 14,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#999",
            }}>
                Video Producer · Drone Pilot · Visual Storyteller
            </motion.p>

            {/* Scroll indicator */}
            <motion.div
                {...fadeUp(0.5)}
                style={{
                    position: "absolute",
                    bottom: 80,
                    right: 48,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                    fontSize: 10,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#555",
                }}
            >
                <span>scroll</span>
                <div style={{ width: 1, height: 60, background: "rgba(240,237,232,0.1)", overflow: "hidden", position: "relative" }}>
                    <motion.div
                        animate={{ y: ["−100%", "100%"] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
                        style={{ width: "100%", height: "100%", background: "#999" }}
                    />
                </div>
            </motion.div>
        </section>
    )
}
