import { motion } from "framer-motion"
import { Link } from "react-router"
import { staggerContainer, fadeUp, wordReveal } from "../animations.js"

const headingWords = "Preparation intelligence engineered for your most ambitious interviews.".split(" ")

export default function Hero() {
    const MotionDiv = motion.div
    const MotionP = motion.p
    const MotionSpan = motion.span

    return (
        <section className="noise-overlay relative flex min-h-screen items-center overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <MotionDiv
                    animate={{ x: [0, 60, -20, 0], y: [0, -30, 20, 0], scale: [1, 1.08, 0.96, 1] }}
                    transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-[8%] top-[10%] h-72 w-72 rounded-full bg-cyan-400/20 blur-[110px]"
                />
                <MotionDiv
                    animate={{ x: [0, -70, 30, 0], y: [0, 45, -20, 0], scale: [1, 0.92, 1.06, 1] }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute right-[8%] top-[18%] h-80 w-80 rounded-full bg-rose-300/18 blur-[120px]"
                />
                <MotionDiv
                    animate={{ opacity: [0.24, 0.48, 0.24] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
            </div>

            <div className="section-shell py-28">
                <MotionDiv
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="grid items-end gap-16 lg:grid-cols-[1.15fr_0.85fr]"
                >
                    <div className="max-w-4xl">
                        <MotionDiv variants={fadeUp} className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.24em] text-mist-200/78">
                            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(81,229,255,0.8)]" />
                            Interview AI Studio
                        </MotionDiv>

                        <h1 className="max-w-5xl font-display text-5xl leading-[0.95] font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-8xl">
                            {headingWords.map((word, index) => (
                                <span key={`${word}-${index}`} className="mr-[0.22em] inline-block overflow-hidden align-top">
                                    <MotionSpan variants={wordReveal} custom={index} className="inline-block">
                                        {word}
                                    </MotionSpan>
                                </span>
                            ))}
                        </h1>

                        <MotionP
                            variants={fadeUp}
                            className="mt-8 max-w-2xl text-lg leading-8 text-mist-200/72 md:text-xl"
                        >
                            A cinematic briefing room for candidates who want more than generic prep. Transform job briefs,
                            strengths, and gaps into a premium interview roadmap with motion-smooth clarity.
                        </MotionP>

                        <MotionDiv variants={fadeUp} className="mt-10 flex flex-col gap-4 sm:flex-row">
                            <Link
                                to="/login"
                                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-cyan-300/30 bg-white px-7 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-ink-950 transition-transform duration-300 hover:scale-[1.03]"
                            >
                                <span className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(81,229,255,0.55),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                <span className="relative">Launch Workspace</span>
                            </Link>
                            <Link
                                to="/register"
                                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:scale-[1.03] hover:bg-white/10"
                            >
                                Start Free
                            </Link>
                        </MotionDiv>
                    </div>

                    <MotionDiv
                        variants={fadeUp}
                        className="glass-panel relative rounded-[2rem] p-6 sm:p-8"
                    >
                        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <p className="text-xs uppercase tracking-[0.3em] text-mist-200/55">Live Briefing</p>
                                <p className="mt-2 text-2xl font-semibold text-white">Senior Product Systems Interview</p>
                            </div>
                            <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-emerald-200">
                                Ready
                            </div>
                        </div>

                        <div className="space-y-4">
                            {[
                                "Narrative-fit score recalibrated from your resume and role brief.",
                                "Question bank sequenced by leverage, risk, and expected interviewer intent.",
                                "Five-day cadence generated with role-specific deep work blocks."
                            ].map((item) => (
                                <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-sm leading-7 text-mist-200/75">
                                    {item}
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 grid gap-4 sm:grid-cols-3">
                            {[
                                { label: "Match", value: "92%" },
                                { label: "Signals", value: "18" },
                                { label: "Prep Window", value: "5 Days" }
                            ].map((stat) => (
                                <div key={stat.label} className="rounded-2xl border border-white/8 bg-black/20 p-4">
                                    <p className="text-xs uppercase tracking-[0.2em] text-mist-200/50">{stat.label}</p>
                                    <p className="mt-3 text-3xl font-semibold text-white">{stat.value}</p>
                                </div>
                            ))}
                        </div>
                    </MotionDiv>
                </MotionDiv>
            </div>
        </section>
    )
}
