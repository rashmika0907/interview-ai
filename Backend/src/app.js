const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const { FRONTEND_URL, ALLOWED_ORIGINS } = require("./config/env")

const app = express()

// CORS must be first, before other middleware
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || ALLOWED_ORIGINS.includes(origin)) {
            return callback(null, true)
        }

        return callback(new Error(`Origin ${origin} is not allowed by CORS`))
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(express.json())
app.use(cookieParser())
app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "Server is healthy"
    })
})

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

/* global error handler */
app.use((err, req, res, next) => {
    console.error("Global error handler:", err)
    // Ensure CORS headers are set even on errors
    res.header('Access-Control-Allow-Origin', FRONTEND_URL)
    res.header('Access-Control-Allow-Credentials', 'true')
    res.status(500).json({
        message: "Internal server error",
        error: err.message
    })
})

module.exports = app
