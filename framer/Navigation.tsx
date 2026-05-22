// Navigation — pega esto en Framer: Assets → Code → + → pega y guarda
import { useState, useEffect } from "react"
import { motion } from "framer-motion"

const links = [
    { label: "Work", doubled: "W W O O R R K K" },
    { label: "About", doubled: "A A B B O O U U T T" },
    { label: "Contact", doubled: "C C O O N N T T A A C C T T" },
]

export default function Navigation() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60)
        window.addEventListener("scroll", onScroll)
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    return (
        <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            style={{
                position: "fixed",
                top: 0, left: 0, right: 0,
                zIndex: 100,
                padding: "28px 48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: scrolled ? "rgba(8,8,8,0.85)" : "transparent",
                backdropFilter: scrolled ? "blur(12px)" : "none",
                transition: "background 0.3s ease",
                fontFamily: "'Syne', sans-serif",
            }}
        >
            <a href="/" style={{ color: "#f0ede8", textDecoration: "none", fontSize: 18, fontWeight: 700, letterSpacing: "0.02em" }}>
                JR©
            </a>

            <div style={{ display: "flex", gap: 40 }}>
                {links.map((link) => (
                    <NavLink key={link.label} label={link.label} doubled={link.doubled} />
                ))}
            </div>
        </motion.nav>
    )
}

function NavLink({ label, doubled }: { label: string; doubled: string }) {
    const [hovered, setHovered] = useState(false)
    return (
        <a
            href={`/${label.toLowerCase()}`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                color: "#f0ede8",
                textDecoration: "none",
                fontFamily: "'Syne', sans-serif",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                position: "relative",
                overflow: "hidden",
                height: 16,
                display: "flex",
                alignItems: "center",
            }}
        >
            <motion.span
                animate={{ y: hovered ? "-100%" : "0%" }}
                transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
                style={{ display: "block", whiteSpace: "nowrap" }}
            >
                {doubled}
            </motion.span>
            <motion.span
                animate={{ y: hovered ? "-100%" : "0%" }}
                transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
                style={{
                    position: "absolute",
                    top: "100%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    whiteSpace: "nowrap",
                }}
            >
                {label}
            </motion.span>
        </a>
    )
}
