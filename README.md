# FreelanceShield 📄⚖️

FreelanceShield is an advanced, AI-powered contract analysis and decision-making platform engineered specifically for freelancers, startups, and small business owners. The platform transforms dense, intimidating legal jargon into highly structured, plain-English insights, explicitly guiding users toward an optimal final action: **Sign, Negotiate, or Escalate**.

This repository houses the modern frontend application built on Vite and React, integrated seamlessly with a serverless Supabase backend config.

## 🚀 Core Features

### 🧠 3-Pass AI Analysis & Decision Engine
Processes uploaded documents through an automated multi-step pipeline powered by advanced LLMs:
* **Pass 1 (Detection & Simplification):** Automatically identifies the contract type (e.g., NDA, Employment Contract, Service Agreement) and translates clauses into conversational English.
* **Pass 2 (Risk Analysis):** Maps individual clauses into visual traffic-light risk profiles: **Red** (High Risk), **Yellow** (Caution/Negotiation needed), and **Green** (Safe).
* **Pass 3 (Decision Engine):** Combines overall contract insights to generate a dynamic letter-grade **Risk Score (A to F)** and a definitive next-step recommendation.

### 🛠️ Advanced Legal Strategy Toolsets
* **Clause-by-Clause Audit:** Displays original legalese side-by-side with its simplified translation, risk severity, and target correction text.
* **Outcome Simulator:** Leverages predictive behavior models to map out real-world consequences into *Best-Case*, *Likely*, and *Worst-Case* scenarios.
* **Negotiation Engine:** Automatically creates alternative boilerplate clauses and conversational talking points for users to send back to clients.
* **Context-Aware AI Chatbot:** An interactive assistant holding complete semantic context of the active document for precise, ad-hoc natural language querying.

## 🏗️ Tech Stack

This project is configured as a fast, type-safe Single Page Application (SPA) leveraging serverless backend services:

* **Frontend Framework:** React with TypeScript (`tsconfig.json`)
* **Build Tool & Dev Server:** Vite (`vite.config.ts`)
* **Styling:** Tailwind CSS (`tailwind.config.js` via `postcss.config.js`)
* **Linter & Code Quality:** ESLint (`eslint.config.js` Flat Config)
* **Backend, Auth & Database:** Supabase (`supabase/` local CLI migrations and edge functions directory)
  
[Browser Client] ──(Vite Dev Server / Production SPA)
│
├───> Authentication & Database ───> Supabase Core (PostgreSQL)
└───> Contract AI Pipeline       ───> Supabase Edge Functions (Claude/GPT AI)

🔒 Security & Data Compliance
FreelanceShield isolates parsed texts inside highly secure storage structures. File text extraction and parsing routines clear out high-risk matching PII metrics, and vectors are fully localized into individual workspace boundaries inside database policies.

📝 Disclaimer
FreelanceShield is an AI assistant analyzing documents based on algorithmic indicators. Generated content is strictly for informational and educational purposes and does not constitute formal legal advice.
