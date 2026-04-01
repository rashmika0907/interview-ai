const { GoogleGenAI } = require("@google/genai")
const OpenAI = require("openai")
const puppeteer = require("puppeteer")
const fs = require('fs')
const os = require("os")
const path = require('path')
const {
    AI_PROVIDER,
    GEMINI_API_KEY,
    GEMINI_MODEL,
    GROQ_API_KEY,
    GROQ_MODEL,
    PUPPETEER_EXECUTABLE_PATH
} = require("../config/env")

const geminiClient = GEMINI_API_KEY ? new GoogleGenAI({ apiKey: GEMINI_API_KEY }) : null
const groqClient = GROQ_API_KEY ? new OpenAI({
    apiKey: GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1"
}) : null

function parseJsonResponse(text) {
    const sanitizedText = text.trim()
    const fencedJsonMatch = sanitizedText.match(/```json\s*([\s\S]*?)```/i)
    const jsonText = fencedJsonMatch ? fencedJsonMatch[1].trim() : sanitizedText

    return JSON.parse(jsonText)
}

async function generateJsonWithGemini(prompt) {
    const response = await geminiClient.models.generateContent({
        model: GEMINI_MODEL,
        contents: prompt,
        config: {
            responseMimeType: "application/json"
        }
    })

    if (!response.text) {
        throw new Error("Gemini returned an empty response.")
    }

    return parseJsonResponse(response.text)
}

async function generateJsonWithGroq(prompt) {
    const completion = await groqClient.chat.completions.create({
        model: GROQ_MODEL,
        temperature: 0.3,
        messages: [
            {
                role: "system",
                content: "Return only valid JSON. Do not include markdown fences or explanation."
            },
            {
                role: "user",
                content: prompt
            }
        ]
    })

    const text = completion.choices?.[0]?.message?.content

    if (!text) {
        throw new Error("Groq returned an empty response.")
    }

    return parseJsonResponse(text)
}

async function generateJson(prompt) {
    if (AI_PROVIDER === "groq") {
        return generateJsonWithGroq(prompt)
    }

    return generateJsonWithGemini(prompt)
}

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
    const prompt = `You are an expert interview coach. Generate a comprehensive interview report for a candidate.

Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}

Requirements:
- Generate AT LEAST 8-10 technical questions covering different aspects of the role
- Generate AT LEAST 5-6 behavioral questions
- Create a preparation plan with EXACTLY 5 days minimum (can be more if needed)

Return ONLY a valid JSON object with this exact structure (no markdown, no explanation):
{
    "matchScore": number between 0-100,
    "technicalQuestions": [{"question": "string", "intention": "string", "answer": "string"}],
    "behavioralQuestions": [{"question": "string", "intention": "string", "answer": "string"}],
    "skillGaps": [{"skill": "string", "severity": "low" | "medium" | "high"}],
    "preparationPlan": [{"day": number, "focus": "string", "tasks": ["string"]}],
    "title": "string - job title"
}`

    return generateJson(prompt)
}



async function generatePdfFromHtml(htmlContent) {
    const tempDir = path.join(os.tmpdir(), "interview-ai", "puppeteer")
    
    if (!fs.existsSync(tempDir)) {
        fs.mkdirSync(tempDir, { recursive: true })
    }
    
    const userDataDir = path.join(tempDir, `profile_${Date.now()}_${Math.random().toString(36).substring(7)}`)
    
    let browser
    try {
        const launchOptions = {
            headless: 'new',
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-accelerated-2d-canvas',
                '--no-first-run',
                '--no-zygote',
                '--disable-gpu'
            ],
            userDataDir: userDataDir
        }

        if (PUPPETEER_EXECUTABLE_PATH) {
            launchOptions.executablePath = PUPPETEER_EXECUTABLE_PATH
        }

        browser = await puppeteer.launch(launchOptions)
        
        const page = await browser.newPage()
        await page.setContent(htmlContent, { waitUntil: "networkidle0" })

        const pdfBuffer = await page.pdf({
            format: "A4",
            margin: {
                top: "20mm",
                bottom: "20mm",
                left: "15mm",
                right: "15mm"
            }
        })

        return pdfBuffer
    } finally {
        if (browser) {
            await browser.close()
        }
        // Clean up user data directory
        try {
            if (fs.existsSync(userDataDir)) {
                fs.rmSync(userDataDir, { recursive: true, force: true })
            }
        } catch (e) {}
    }
}

async function generateContentPdf({ title, content }) {
    const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; padding: 20px; }
                h1 { color: #333; border-bottom: 2px solid #ff2d78; padding-bottom: 10px; }
                h2 { color: #555; margin-top: 30px; }
                ul { margin-left: 20px; }
                li { margin-bottom: 8px; }
                p { margin: 10px 0; }
            </style>
        </head>
        <body>
            <h1>${title}</h1>
            ${content}
        </body>
        </html>
    `
    return await generatePdfFromHtml(htmlContent)
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {
    const prompt = `You are an expert resume writer. Generate a professional resume.

Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}

Return ONLY a valid JSON object with this structure (no markdown, no explanation):
{
    "html": "string containing complete HTML resume"
}

The HTML should be professional, ATS-friendly, and visually appealing. Keep it 1-2 pages long.`

    const jsonContent = await generateJson(prompt)
    const pdfBuffer = await generatePdfFromHtml(jsonContent.html)
    return pdfBuffer
}

module.exports = { generateInterviewReport, generateResumePdf, generateContentPdf }
