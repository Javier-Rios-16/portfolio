// Work Grid — pega esto en Framer
import { useState } from "react"
import { motion } from "framer-motion"
import { addPropertyControls, ControlType } from "framer"

const projects = [
    { index: "01", title: "Havas Agency", category: "Brand Content · Video", color: "#1a1a1a", span: 2 },
    { index: "02", title: "El Almendro", category: "Campaign · Social Media", color: "#111", span: 1 },
    { index: "03", title: "Svenson", category: "UGC · Content Creation", color: "#161616", span: 1 },
    { index: "04", title: "OMODA & JAECOO", category: "Automotive · Social", color: "#131313", span: 2 },
]

export default function WorkGrid() {
    return (
        <section style={{ padding: "120px 48px", background: "#080808" }}>
            {/* Header */}
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid rgba(240,237,232,0.1)",
                paddingBottom: 20,
                marginBottom: 64,
            }}>
                <span style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#999",
                }}>
                    Selected Work
                </span>
                <a href="/work" style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 12,
                    color: "#666",
                    textDecoration: "none",
                    transition: "color 0.2s",
                }}>
                    View all →
                </a>
            </div>

            {/* Grid */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 2,
            }}>
                {projects.map((p) => (
                    <WorkItem key={p.index} {...p} />
                ))}
            </div>
        </section>
    )
}

function WorkItem({ index, title, category, color, span }: any) {
    const [hovered, setHovered] = useState(false)

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            style={{ gridColumn: `span ${span}`, cursor: "pointer" }}
        >
            {/* Thumbnail */}
            <div style={{
                aspectRatio: span === 2 ? "16/7" : "16/9",
                background: color,
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}>
                <motion.span
                    animate={{ scale: hovered ? 1.04 : 1 }}
                    transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                    style={{
                        fontFamily: "'Syne', sans-serif",
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.2em",
                        color: "rgba(255,255,255,0.12)",
                        textTransform: "uppercase",
                        display: "block",
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    {title}
                </motion.span>
            </div>

            {/* Info */}
            <div style={{
                padding: "16px 0 4px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
            }}>
                <span style={{
                    fontFamily: "'Syne', sans-serif",
                    fontSize: 15,
                    fontWeight: 600,
                    color: "#f0ede8",
                }}>
                    {title}
                </span>
                <span style={{ fontSize: 11, color: "#555", letterSpacing: "0.05em" }}>
                    {category}
                </span>
            </div>
        </motion.div>
    )
}

addPropertyControls(WorkGrid, {
    showAll: {
        type: ControlType.Boolean,
        defaultValue: false,
        title: "Show all projects",
    },
})
