# NaoTranslate: AI-Powered Doctor-Patient Translation Bridge

## Overview
NaoTranslate is a real-time healthcare communication tool designed to bridge language barriers between doctors and patients. It features real-time text/audio translation, persistent history, search, and AI-generated medical summaries (SOAP notes).

## 🚀 Live Demo
[Insert your Vercel deployment link here]

## 🛠 Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + Lucide React
- **Backend**: Next.js API Routes (Serverless)
- **Database**: Firebase Firestore (Real-time syncing)
- **Storage**: Firebase Storage (Audio blobs)
- **AI Integration**: Google Gemini Pro (Translation & Medical Summarization)

## ✨ Features
1. **Role-Based Interface**: Distinct UIs for Doctors and Patients.
2. **Real-Time Translation**: Powered by Gemini LLM for high medical accuracy.
3. **Audio Support**: Record voice messages directly in chat; uploaded to cloud storage.
4. **Intelligent Summarization**: Generates SOAP-style notes highlighting symptoms and action plans.
5. **Contextual Search**: Filter conversation history instantly.

## 🤖 AI Decisions
- **Why Gemini?**: Chosen for its superior context window and cost-effectiveness for real-time applications compared to GPT-4.
- **Prompt Engineering**: Specifically tuned to strip conversational fluff and retain medical terminology during translation.

## ⚠️ Known Limitations (12h Hackathon Scope)
- Audio-to-Text (ASR) is currently simulated or relies on user description; full integration would use Whisper API.
- Auth is anonymous for speed; production would use Firebase Auth.