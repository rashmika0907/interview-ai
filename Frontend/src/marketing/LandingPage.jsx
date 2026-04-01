import { motion } from "framer-motion"
import Hero from "./components/Hero.jsx"
import ScrollStorySection from "./components/ScrollStorySection.jsx"
import FeaturesSection from "./components/FeaturesSection.jsx"
import InteractiveSection from "./components/InteractiveSection.jsx"
import Footer from "./components/Footer.jsx"

const pageTransition = {
    initial: { opacity: 0, y: 24 },
    animate: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
    }
}

export default function LandingPage() {
    const MotionDiv = motion.div

    return (
        <MotionDiv
            initial={pageTransition.initial}
            animate={pageTransition.animate}
            className="relative overflow-hidden bg-transparent text-white"
        >
            <Hero />
            <ScrollStorySection />
            <FeaturesSection />
            <InteractiveSection />
            <Footer />
        </MotionDiv>
    )
}
