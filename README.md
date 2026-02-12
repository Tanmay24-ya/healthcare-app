🏥 Healthcare Translation & Clinical Summary App
🔍 Project Overview

This project is a healthcare-focused communication platform designed to bridge language gaps between doctors and patients.

The application enables real-time translation of medical conversations and generates structured clinical summaries to assist in documentation and follow-up.

The goal was to build a reliable, production-ready solution that demonstrates AI integration, clean architecture, and thoughtful system design.

✨ Features Implemented
✅ Real-Time Medical Translation

Translates doctor–patient messages

Maintains medical terminology accuracy

Supports multilingual conversations

✅ Structured Clinical Summary

Extracts:

Symptoms

Diagnoses

Medications

Follow-up instructions

Returns structured JSON format for safe clinical usage

✅ Conversation Management

Stores message history

Role-based communication (Doctor / Patient)

✅ Audio Transcription (Experimental)

Accepts audio input

Transcribes medical speech into text

✅ Live Deployment

Fully deployed on Vercel

Accessible via public URL

🛠 Tech Stack
Frontend

Next.js (App Router)

React

Tailwind CSS

Backend

Node.js

API Routes (Next.js server functions)

Database

MongoDB (Mongoose schemas)

AI Integration

Google Gemini API (Generative Language API)

Rule-based NLP fallback for deterministic summaries

🤖 AI & LLM Integration Decisions

Used Gemini for:

Medical translation

Clinical summary generation

Implemented deterministic rule-based summary fallback to:

Ensure stability

Avoid AI hallucinations

Maintain reliability in healthcare context

This hybrid approach prioritizes safety and performance.

⚖️ Trade-offs & Limitations

Gemini API requires proper cloud configuration and billing.

AI-generated summaries may vary slightly in structure.

Audio transcription accuracy depends on input quality.

No authentication layer implemented (kept scope focused on communication core).

🧠 Problem-Solving Approach

The focus was on:

Reliability over complexity

Clear separation of translation and summarization logic

Safe JSON structured outputs

Clean, modular architecture

Instead of relying solely on AI, a fallback system was introduced to ensure deterministic outputs in medical contexts.

🚀 Live Application

👉 https://healthcare-app-sepia.vercel.app/

📂 GitHub Repository

👉 https://github.com/Tanmay24-ya/healthcare-app