import { useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Link } from "react-router"

function FloatingCard({ index, item, springX, springY }) {
    const MotionDiv = motion.div
    const x = useTransform(springX, (value) => value * (0.03 + index * 0.012))
    const y = useTransform(springY, (value) => value * (0.03 + index * 0.012))

    return (
        <MotionDiv
            style={{ x, y }}
            className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5"
        >
            <p className="text-sm uppercase tracking-[0.24em] text-gold-300/72">Layer 0{index + 1}</p>
            <p className="mt-3 text-lg text-white">{item}</p>
        </MotionDiv>
    )
}

export default function InteractiveSection() {
    const MotionDiv = motion.div
    const cardRef = useRef(null)
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)
    const springX = useSpring(mouseX, { stiffness: 120, damping: 18, mass: 0.4 })
    const springY = useSpring(mouseY, { stiffness: 120, damping: 18, mass: 0.4 })
    const rotateX = useTransform(springY, [-160, 160], [8, -8])
    const rotateY = useTransform(springX, [-200, 200], [-10, 10])
    const glowOneX = useTransform(springX, (value) => value * 0.18)
    const glowOneY = useTransform(springY, (value) => value * 0.18)
    const glowTwoX = useTransform(springX, (value) => value * -0.12)
    const glowTwoY = useTransform(springY, (value) => value * -0.12)

    const handleMove = (event) => {
        const bounds = cardRef.current.getBoundingClientRect()
        const x = event.clientX - (bounds.left + bounds.width / 2)
        const y = event.clientY - (bounds.top + bounds.height / 2)

        mouseX.set(x)
        mouseY.set(y)
    }

    const reset = () => {
        mouseX.set(0)
        mouseY.set(0)
    }

    return (
        <section className="relative py-28 md:py-40">
            <div className="section-shell">
                <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="max-w-xl">
                        <p className="text-sm uppercase tracking-[0.32em] text-cyan-200/65">Interactive Layer</p>
                        <h2 className="mt-4 font-display text-4xl tracking-[-0.04em] text-white md:text-6xl">
                            Cursor-reactive depth that stays smooth and performance-safe.
                        </h2>
                        <p className="mt-6 text-lg leading-8 text-mist-200/68">
                            Motion values stay on the compositor thread where possible, giving the scene a luxurious feel without
                            introducing scroll jank.
                        </p>
                    </div>

                    <MotionDiv
                        ref={cardRef}
                        onMouseMove={handleMove}
                        onMouseLeave={reset}
                        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                        className="glass-panel relative min-h-[30rem] overflow-hidden rounded-[2.25rem] p-8"
                    >
                        <MotionDiv
                            style={{ x: glowOneX, y: glowOneY }}
                            className="absolute left-12 top-12 h-40 w-40 rounded-full bg-cyan-300/16 blur-[90px]"
                        />
                        <MotionDiv
                            style={{ x: glowTwoX, y: glowTwoY }}
                            className="absolute bottom-6 right-10 h-52 w-52 rounded-full bg-blue-400/16 blur-[100px]"
                        />

                        <div className="relative z-10 grid h-full gap-6 md:grid-cols-[1.1fr_0.9fr]">
                            <div className="flex flex-col justify-between rounded-[1.75rem] border border-white/10 bg-black/20 p-6">
                                <div>
                                    <p className="text-xs uppercase tracking-[0.28em] text-mist-200/55">Adaptive scene</p>
                                    <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white">
                                        Move through the interface and it responds with gentle atmospheric drift.
                                    </h3>
                                </div>
                                <Link
                                    to="/register"
                                    className="mt-8 inline-flex w-fit items-center rounded-full border border-white/14 bg-white/8 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-white/14"
                                >
                                    Build your flow
                                </Link>
                            </div>

                            <div className="grid gap-4">
                                {[
                                    "Mouse-follow lighting",
                                    "Subtle orbital movement",
                                    "Spring-smoothed response"
                                ].map((item, index) => (
                                    <FloatingCard key={item} index={index} item={item} springX={springX} springY={springY} />
                                ))}
                            </div>
                        </div>
                    </MotionDiv>
                </div>
            </div>
        </section>
    )
}
