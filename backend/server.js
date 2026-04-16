import express from "express";
import cors from "cors";
import multer from "multer";
import pdfParse from "pdf-parse";
import OpenAI from "openai";
import fs from "fs";

const app = express();
app.use(cors());

const upload = multer({ dest: "uploads/" });

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/analyze", upload.single("resume"), async (req, res) => {
  const filePath = req.file.path;

  try {
    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(dataBuffer);

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
  { 
    role: "system", 
    content: `You are an ATS resume analyzer.

Return the response strictly in this format:

Score: <number>/100

Missing Keywords:
- keyword 1
- keyword 2

Improvements:
- improvement 1
- improvement 2
`
  },
  { role: "user", content: pdfData.text }
],
    });

    fs.unlinkSync(filePath);

    res.json({ analysis: response.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: "Analysis failed" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
