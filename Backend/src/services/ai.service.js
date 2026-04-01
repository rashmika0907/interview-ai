const puppeteer = require("puppeteer")
const fs = require('fs')
const path = require('path')

// Ollama local API configuration
const OLLAMA_API_URL = "http://localhost:11434/api/generate"

async function callOllama(prompt) {
    const response = await fetch(OLLAMA_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            model: "llama3.2",
            prompt: prompt,
            stream: false,
            format: "json"
        })
    })
    
    if (!response.ok) {
        throw new Error(`Ollama API error: ${response.status}`)
    }
    
    const data = await response.json()
    return data.response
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

    const responseText = await callOllama(prompt)
    return JSON.parse(responseText)
}



async function generatePdfFromHtml(htmlContent) {
    // Use workspace temp directory which is writable
    const tempDir = path.join('/Users/rashmikasharma/Downloads/interview-ai-main', '.puppeteer_temp')
    
    // Ensure temp directory exists
    if (!fs.existsSync(tempDir)) {
        fs.mkdirSync(tempDir, { recursive: true })
    }
    
    const userDataDir = path.join(tempDir, `profile_${Date.now()}_${Math.random().toString(36).substring(7)}`)
    
    let browser
    try {
        browser = await puppeteer.launch({
            headless: 'new',
            executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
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
        })
        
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

    const responseText = await callOllama(prompt)
    const jsonContent = JSON.parse(responseText)
    const pdfBuffer = await generatePdfFromHtml(jsonContent.html)
    return pdfBuffer
}

module.exports = { generateInterviewReport, generateResumePdf, generateContentPdf }