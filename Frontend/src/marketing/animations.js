export const fadeUp = {
    hidden: { opacity: 0, y: 36 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
    }
}

export const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.08
        }
    }
}

export const wordReveal = {
    hidden: { opacity: 0, y: "110%" },
    visible: (index) => ({
        opacity: 1,
        y: "0%",
        transition: {
            duration: 0.7,
            delay: index * 0.07,
            ease: [0.22, 1, 0.36, 1]
        }
    })
}
