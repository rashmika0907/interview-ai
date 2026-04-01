import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { fadeUp, staggerContainer } from "../animations.js"

const features = [
    {
        title: "Signal-first analysis",
        description: "Cut through generic prep with distilled strengths, risks, and likely interview pressure points."
    },
    {
        title: "Question choreography",
        description: "Technical and behavioral prompts arrive in a deliberate progression instead of a random list."
    },
    {
        title: "Cinematic delivery",
        description: "Smooth transitions, layered depth, and premium motion create a product feel with real character."
    }
]

function FeatureCard({ feature, index }) {
    const MotionArticle = motion.article
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })

    const gradient = useMemo(() => [
        "from-cyan-300/18 via-white/8 to-transparent",
        "from-blue-300/18 via-white/8 to-transparent",
        "from-rose-300/18 via-white/8 to-transparent"
    ][index], [index])

    const handlePointerMove = (event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        const percentX = (event.clientX - bounds.left) / bounds.width
        const percentY = (event.clientY - bounds.top) / bounds.height

        setTilt({
            rotateX: (0.5 - percentY) * 12,
            rotateY: (percentX - 0.5) * 14
        })
    }

    return (
        <MotionArticle
            variants={fadeUp}
            onMouseMove={handlePointerMove}
            onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
            style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformStyle: "preserve-3d" }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="group relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-[0_24px_70px_rgba(0,0,0,0.32)]"
        >
            <div className={`absolute inset-0 rounded-[2rem] bg-linear-to-br ${gradient} opacity-70`} />
            <div className="absolute inset-[1px] rounded-[calc(2rem-1px)] bg-linear-to-b from-white/[0.06] to-black/20" />
            <div className="relative [transform:translateZ(40px)]">
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/14 bg-white/8 text-lg font-semibold text-white">
                    0{index + 1}
                </div>
                <h3 className="text-3xl font-semibold tracking-[-0.03em] text-white">{feature.title}</h3>
                <p className="mt-4 max-w-sm leading-7 text-mist-200/70">{feature.description}</p>
            </div>
            <div className="pointer-events-none absolute -right-10 top-1/3 h-28 w-28 rounded-full bg-white/12 blur-3xl transition-opacity duration-300 group-hover:opacity-90" />
        </MotionArticle>
    )
}

export default function FeaturesSection() {
    const MotionDiv = motion.div

    return (
        <section className="relative py-28 md:py-36">
            <div className="section-shell">
                <MotionDiv
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <MotionDiv variants={fadeUp} className="mx-auto max-w-3xl text-center">
                        <p className="text-sm uppercase tracking-[0.32em] text-cyan-200/65">Features</p>
                        <h2 className="mt-4 font-display text-4xl tracking-[-0.04em] text-white md:text-6xl">
                            Premium interaction design with product-grade restraint.
                        </h2>
                        <p className="mt-6 text-lg leading-8 text-mist-200/68">
                            Every card is tuned for depth, hover lighting, and staggered reveal so the interface feels deliberate
                            instead of template-driven.
                        </p>
                    </MotionDiv>

                    <MotionDiv variants={staggerContainer} className="mt-16 grid gap-6 lg:grid-cols-3">
                        {features.map((feature, index) => (
                            <FeatureCard key={feature.title} feature={feature} index={index} />
                        ))}
                    </MotionDiv>
                </MotionDiv>
            </div>
        </section>
    )
}
