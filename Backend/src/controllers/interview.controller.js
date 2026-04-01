const { PDFParse } = require("pdf-parse")
const { generateInterviewReport, generateContentPdf } = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")




/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
async function generateInterViewReportController(req, res) {
    try {
        let resumeText = ""
        
        // Parse PDF if file is uploaded
        if (req.file) {
            const pdfParser = new PDFParse(Uint8Array.from(req.file.buffer))
            const pdfData = await pdfParser.getText()
            resumeText = pdfData.text
        }
        
        const { selfDescription, jobDescription } = req.body

        const interViewReportByAi = await generateInterviewReport({
            resume: resumeText,
            selfDescription,
            jobDescription
        })

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeText,
            selfDescription,
            jobDescription,
            ...interViewReportByAi
        })

        res.status(201).json({
            message: "Interview report generated successfully.",
            interviewReport
        })
    } catch (err) {
        console.error("Generate report error:", err)
        // Check if it's a Google AI API error
        if (err.status === 503 || err.message?.includes("high demand")) {
            return res.status(503).json({
                message: "AI service is currently experiencing high demand. Please try again in a few moments.",
                error: "Service temporarily unavailable"
            })
        }
        res.status(500).json({
            message: "Failed to generate interview report",
            error: err.message
        })
    }
}

/**
 * @description Controller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req, res) {

    const { interviewId } = req.params

    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}


/** 
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


/**
 * @description Controller to generate PDF (roadmap or questions) based on interview report.
 */
async function generatePdfController(req, res) {
    try {
        const { interviewReportId } = req.params
        const { type } = req.body

        const interviewReport = await interviewReportModel.findById(interviewReportId)

        if (!interviewReport) {
            return res.status(404).json({
                message: "Interview report not found."
            })
        }

        const { preparationPlan, technicalQuestions, behavioralQuestions, title } = interviewReport

        let pdfBuffer
        let filename

        if (type === 'roadmap') {
            pdfBuffer = await generateContentPdf({
                title: `Preparation Roadmap - ${title || 'Interview Plan'}`,
                content: preparationPlan.map(day => `
                    <h2>Day ${day.day}: ${day.focus}</h2>
                    <ul>
                        ${day.tasks.map(task => `<li>${task}</li>`).join('')}
                    </ul>
                `).join('')
            })
            filename = `roadmap_${interviewReportId}.pdf`
        } else if (type === 'questions') {
            pdfBuffer = await generateContentPdf({
                title: `Interview Questions - ${title || 'Interview Plan'}`,
                content: `
                    <h2>Technical Questions</h2>
                    ${technicalQuestions.map((q, i) => `
                        <div style="margin-bottom: 20px;">
                            <p><strong>Q${i + 1}:</strong> ${q.question}</p>
                            <p><em>Intention:</em> ${q.intention}</p>
                            <p><em>Answer:</em> ${q.answer}</p>
                        </div>
                    `).join('')}
                    <h2>Behavioral Questions</h2>
                    ${behavioralQuestions.map((q, i) => `
                        <div style="margin-bottom: 20px;">
                            <p><strong>Q${i + 1}:</strong> ${q.question}</p>
                            <p><em>Intention:</em> ${q.intention}</p>
                            <p><em>Answer:</em> ${q.answer}</p>
                        </div>
                    `).join('')}
                `
            })
            filename = `questions_${interviewReportId}.pdf`
        } else {
            return res.status(400).json({ message: "Invalid type. Use 'roadmap' or 'questions'." })
        }

        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=${filename}`
        })

        res.send(pdfBuffer)
    } catch (err) {
        console.error("Generate PDF error:", err)
        res.status(500).json({
            message: "Failed to generate PDF",
            error: err.message
        })
    }
}

module.exports = { generateInterViewReportController, getInterviewReportByIdController, getAllInterviewReportsController, generatePdfController }