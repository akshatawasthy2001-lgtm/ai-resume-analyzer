# \# 🧠 AI Resume Analyzer

# 

# An AI-powered web application that analyzes resumes and provides ATS-style scoring, keyword insights, and actionable improvement suggestions using Large Language Models (LLMs).

# 

# \---

# 

# \## 🚀 Features

# 

# \* 📄 Upload and analyze PDF resumes

# \* 🤖 AI-powered resume evaluation using OpenAI

# \* 📊 ATS-style scoring (out of 100)

# \* 🎯 Missing keyword detection

# \* 🛠 Actionable improvement suggestions

# \* ⚡ Fast and simple user interface

# 

# \---

# 

# \## 🛠 Tech Stack

# 

# \### Frontend

# 

# \* React

# \* Vite

# 

# \### Backend

# 

# \* Node.js

# \* Express.js

# \* Multer (file uploads)

# \* pdf-parse (PDF text extraction)

# 

# \### AI

# 

# \* OpenAI GPT models for resume analysis

# 

# \---

# 

# \## 🧠 How It Works

# 

# 1\. User uploads a resume (PDF)

# 2\. Backend extracts text using `pdf-parse`

# 3\. Extracted content is sent to OpenAI API

# 4\. AI analyzes resume and returns:

# 

# &#x20;  \* ATS Score

# &#x20;  \* Missing Keywords

# &#x20;  \* Improvement Suggestions

# 5\. Results are displayed on the frontend

# 

# \---

# 

# \## 🏗 Architecture

# 

# \* \*\*Frontend (React):\*\*

# 

# &#x20; \* Handles file upload and displays analysis results

# &#x20; \* Communicates with backend via REST API

# 

# \* \*\*Backend (Node.js):\*\*

# 

# &#x20; \* Handles file upload and parsing

# &#x20; \* Integrates with OpenAI API for analysis

# 

# \* \*\*AI Layer:\*\*

# 

# &#x20; \* Uses prompt engineering to generate structured ATS feedback

# 

# \---

# 

# \## 📦 Project Structure

# 

# ```id="c9fsq2"

# ai-resume-analyzer/

# ├── frontend/      # React app

# ├── backend/       # Node.js API

# ├── .env.example   # Environment variables template

# └── README.md

# ```

# 

# \---

# 

# \## ⚙️ Setup Instructions

# 

# \### 1. Clone Repository

# 

# ```id="4sm0p4"

# git clone https://github.com/your-username/ai-resume-analyzer.git

# cd ai-resume-analyzer

# ```

# 

# \---

# 

# \### 2. Backend Setup

# 

# ```id="lpl91p"

# cd backend

# npm install

# ```

# 

# Create `.env` file:

# 

# ```id="9m5y0c"

# OPENAI\_API\_KEY=your\_api\_key\_here

# ```

# 

# Run backend:

# 

# ```id="3fd3w3"

# node server.js

# ```

# 

# \---

# 

# \### 3. Frontend Setup

# 

# ```id="7dfg4r"

# cd frontend

# npm install

# npm run dev

# ```

# 

# \---

# 

# \## 📸 Preview

# 

# > Add screenshots of:

# 

# \* Resume upload screen

# \* AI analysis output

# 

# \---

# 

# \## 🌐 Future Improvements

# 

# \* 🔐 User authentication (JWT / Firebase)

# \* 📈 Resume history tracking

# \* 📊 Visual ATS score breakdown (charts)

# \* 📄 Downloadable analysis report

# \* ☁️ Deployment (Vercel + Render)

# 

# \---

# 

# \## 📌 Note

# 

# \* OpenAI API key is required to enable AI features

# \* AI responses depend on API usage and model availability

# \* This project focuses on demonstrating AI integration with full-stack architecture

# 

# \---

# 

# \## 👨‍💻 Author

# 

# Akshat Awasthy

# GitHub: https://github.com/akshatawasthy2001-lgtm



