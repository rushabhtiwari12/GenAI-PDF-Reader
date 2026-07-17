const pdfParse = require("pdf-parse")
const interviewReportModel = require("../models/interviewReport.model.js")
const {generateInterviewReport} = require("../services/ai.service.js")

async function generateInterviewReportController(req,res){
    console.log("Controller started");
    const resumeContent = await(new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const {selfDescription , jobDescription} = req.body

    const interViewReportByAi = await generateInterviewReport({
        resume:resumeContent.text,
        selfDescription,
        jobDescription
    })

    const interviewReport = await interviewReportModel.create({
        user:req.user.id,
        resume:resumeContent.text,
        selfDescription,
        jobDescription,
        ...interViewReportByAi
    })

    res.status(201).json({
        message:"Interview report generated successfully.",
        interviewReport
    })

}
module.exports = {generateInterviewReportController}