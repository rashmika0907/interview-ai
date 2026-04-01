const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()

// CORS must be first, before other middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(express.json())
app.use(cookieParser())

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
    res.header('Access-Control-Allow-Origin', 'http://localhost:5173')
    res.header('Access-Control-Allow-Credentials', 'true')
    res.status(500).json({
        message: "Internal server error",
        error: err.message
    })
})

module.exports = app