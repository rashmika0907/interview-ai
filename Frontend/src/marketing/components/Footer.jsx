import { motion } from "framer-motion"
import { Link } from "react-router"

export default function Footer() {
    const MotionFooter = motion.footer

    return (
        <MotionFooter
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative pb-14 pt-10"
        >
            <div className="section-shell">
                <div className="glass-panel flex flex-col gap-8 rounded-[2rem] px-8 py-10 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-xl">
                        <p className="text-sm uppercase tracking-[0.32em] text-cyan-200/65">Interview AI</p>
                        <h2 className="mt-4 font-display text-3xl tracking-[-0.04em] text-white md:text-5xl">
                            Designed for candidates who want calm, sharp preparation under pressure.
                        </h2>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm uppercase tracking-[0.24em] text-mist-200/65">
                        <Link to="/" className="transition-colors duration-300 hover:text-white">Overview</Link>
                        <Link to="/login" className="transition-colors duration-300 hover:text-white">Login</Link>
                        <Link to="/register" className="transition-colors duration-300 hover:text-white">Register</Link>
                    </div>
                </div>
            </div>
        </MotionFooter>
    )
}
