const path = require("path")

function resolveAiProvider() {
    if (process.env.AI_PROVIDER?.trim()) {
        return process.env.AI_PROVIDER.trim().toLowerCase()
    }

    if (process.env.GROQ_API_KEY?.trim()) {
        return "groq"
    }

    return "gemini"
}

const AI_PROVIDER = resolveAiProvider()

function getRequiredEnvVars() {
    const requiredEnvVars = [ "MONGO_URI", "JWT_SECRET" ]

    if (AI_PROVIDER === "groq") {
        requiredEnvVars.push("GROQ_API_KEY")
    } else {
        requiredEnvVars.push("GEMINI_API_KEY")
    }

    return requiredEnvVars
}

function parseAllowedOrigins(value) {
    if (!value?.trim()) {
        return [ "http://localhost:5173", "http://127.0.0.1:5173" ]
    }

    return value
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean)
}

function validateEnv() {
    const missingEnvVars = getRequiredEnvVars().filter((key) => !process.env[key]?.trim())

    if (missingEnvVars.length > 0) {
        const message = [
            "Missing required environment variables:",
            ...missingEnvVars.map((key) => `- ${key}`),
            "",
            `Create ${path.join(process.cwd(), ".env")} using Backend/.env.example and try again.`
        ].join("\n")

        throw new Error(message)
    }
}

validateEnv()

module.exports = {
    AI_PROVIDER,
    PORT: Number(process.env.PORT || 3000),
    FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:5173",
    ALLOWED_ORIGINS: parseAllowedOrigins(process.env.ALLOWED_ORIGINS),
    MONGO_URI: process.env.MONGO_URI,
    JWT_SECRET: process.env.JWT_SECRET,
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    GEMINI_MODEL: process.env.GEMINI_MODEL || "gemini-2.5-flash",
    GROQ_API_KEY: process.env.GROQ_API_KEY || "",
    GROQ_MODEL: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
    PUPPETEER_EXECUTABLE_PATH: process.env.PUPPETEER_EXECUTABLE_PATH || ""
}
