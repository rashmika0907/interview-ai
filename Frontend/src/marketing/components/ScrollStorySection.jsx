import { useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const beats = [
    {
        label: "Decode",
        title: "The role brief becomes a living strategy layer.",
        description: "We translate responsibilities, hidden expectations, and role language into a visible decision map."
    },
    {
        label: "Simulate",
        title: "Pressure-tested questions surface before the real room does.",
        description: "Technical and behavioral prompts are sequenced with interviewer intent and model answers."
    },
    {
        label: "Execute",
        title: "Every prep block lands with clarity, calm, and momentum.",
        description: "Sticky planning keeps you anchored while motion progress reveals the next move at exactly the right moment."
    }
]

export default function ScrollStorySection() {
    const MotionDiv = motion.div
    const sectionRef = useRef(null)
    const pinRef = useRef(null)
    const cardsRef = useRef([])
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    })

    const orbitY = useTransform(scrollYProgress, [0, 1], ["-10%", "18%"])
    const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"])
    const frameScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1.06])

    useEffect(() => {
        const ctx = gsap.context(() => {
            // GSAP pins the scene and advances each card through the viewport with a scrubbed timeline.
            gsap.timeline({
                scrollTrigger: {
                    trigger: pinRef.current,
                    start: "top top",
                    end: "+=160%",
                    scrub: true,
                    pin: true
                }
            })
                .fromTo(cardsRef.current, { yPercent: 28, opacity: 0.24 }, {
                    yPercent: -18,
                    opacity: 1,
                    stagger: 0.18,
                    ease: "none"
                })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={sectionRef} className="relative py-28 md:py-40">
            <div ref={pinRef} className="section-shell grid min-h-screen items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
                <MotionDiv style={{ y: copyY }} className="max-w-xl">
                    <p className="mb-4 text-sm uppercase tracking-[0.34em] text-cyan-200/70">Scroll Storytelling</p>
                    <h2 className="font-display text-4xl leading-tight tracking-[-0.04em] text-white md:text-6xl">
                        A guided sequence that feels closer to a film trailer than a dashboard.
                    </h2>
                    <p className="mt-6 text-lg leading-8 text-mist-200/68">
                        Framer Motion drives the live scroll transforms while GSAP pins and stages the experience. The result
                        is a confident, high-end rhythm instead of generic section jumps.
                    </p>
                </MotionDiv>

                <MotionDiv style={{ y: orbitY, scale: frameScale }} className="relative">
                    <div className="absolute -left-12 top-10 h-52 w-52 rounded-full bg-blue-400/18 blur-[110px]" />
                    <div className="glass-panel relative overflow-hidden rounded-[2.25rem] p-6 md:p-8">
                        <div className="mb-6 flex items-center justify-between">
                            <p className="text-xs uppercase tracking-[0.28em] text-mist-200/50">Story Engine</p>
                            <p className="text-xs uppercase tracking-[0.28em] text-gold-300/80">Pinned Timeline</p>
                        </div>

                        <div className="space-y-5">
                            {beats.map((beat, index) => (
                                <article
                                    key={beat.label}
                                    ref={(element) => { cardsRef.current[index] = element }}
                                    className="rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-6"
                                >
                                    <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/60">{beat.label}</p>
                                    <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">{beat.title}</h3>
                                    <p className="mt-3 leading-7 text-mist-200/68">{beat.description}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </MotionDiv>
            </div>
        </section>
    )
}
