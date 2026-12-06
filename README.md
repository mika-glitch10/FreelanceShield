<<<<<<< HEAD
# FreelanceShield

**AI-powered freelance contract risk scanner, plain-language clause explainer, and negotiation advisor.**

FreelanceShield helps independent contractors and freelancers spot hidden legal and financial traps—such as uncapped revisions, unilateral indemnification, immediate IP transfer, and restrictive non-competes—before signing. It runs a 3-pass AI analysis pipeline to grade contracts, explain clauses in plain English, simulate real-world outcomes, and generate ready-to-send negotiation counter-proposals.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 5, Tailwind CSS 3, Lucide React
- **Backend & Database:** Supabase (PostgreSQL with Row-Level Security, Deno Edge Functions, `@supabase/supabase-js`)
- **AI Engine:** OpenAI Chat Completions API (`gpt-4o-mini` with JSON mode and SSE streaming)
- **Mobile Packaging:** Capacitor 8 (Android native wrapper)
- **Tooling & Linting:** ESLint 9, `typescript-eslint`, PostCSS, Autoprefixer

---

## Features

- **3-Pass AI Analysis Pipeline (`?action=pipeline`):**
  1. **Pass 1 – Document Intelligence:** Identifies contract type, parties, effective date, governing law, jurisdiction, clause structure, and a one-sentence summary.
  2. **Pass 2 – Deep Risk Analysis:** Evaluates each clause verbatim with plain-English explanations, risk tiers (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`), 1–10 risk scores, reasoning, suggested rewrites, missing protections, and conflicting clauses.
  3. **Pass 3 – Decision Engine:** Produces an overall letter grade (`A`–`F`), safety score (`0–100`), risk distribution breakdown, top 3 priority actions, and a final verdict (`SIGN`, `NEGOTIATE`, or `ESCALATE`).
- **Side-by-Side Analysis Workspace:** Displays the full contract text alongside tabbed views for **Overview**, **Clauses**, **Negotiation Kit**, **Outcome Simulator**, and **Ask AI**.
- **AI Negotiation Kit (`?action=negotiate`):** Generates alternative clause wording, client-facing talking points, and fallback compromise positions for `MEDIUM`, `HIGH`, and `CRITICAL` clauses with one-click clipboard copy.
- **Outcome Simulator (`?action=simulate`):** Forecasts **Worst Case**, **Likely Case**, and **Best Case** scenarios plus trigger conditions for risky clauses.
- **Streaming Contract AI Assistant (`?action=ask`):** Context-aware, Server-Sent Events (SSE) streaming chat with contract-type-specific starter questions.
- **Jurisdiction-Aware Context:** Configurable Home and Client jurisdictions (`California`, `New York`, `Texas`, `Florida`, `India`, `United Kingdom`, `Canada`, `Australia`) passed directly into the analysis pipeline.
- **Trust Certificate Endpoint (`?action=certificate`):** Edge Function endpoint that issues structured verification metadata with UUID and timestamp.
- **Automatic Local Fallback Simulation:** Built-in client-side fallback in [`src/lib/api.ts`](src/lib/api.ts) for contract scanning (NDA, Non-Compete, and Freelance Service Agreements), negotiation kits, outcome simulations, and chat when the Supabase Edge Function is unreachable or unconfigured.
- **Contract Input Dashboard:** Supports pasting raw contract text (50+ characters) or selecting `.pdf`, `.docx`, `.png`, `.jpg`, or `.jpeg` files (file selection currently runs against the built-in sample contract text).
- **Light & Dark Theme:** Persistent theme toggle backed by `localStorage`.
- **Android Build Support:** Preconfigured Capacitor Android project (`com.mika.freelanceshield`).

---

## Prerequisites

- **Node.js:** v18+ (tested with Node `v24.13.0` and npm `11.6.2`)
- **Supabase Project & Supabase CLI:** Required to host the PostgreSQL schema and deploy the `analyze-contract` Edge Function (optional if running with the local fallback simulation)
- **OpenAI API Key:** Required for live `gpt-4o-mini` analysis inside the Edge Function
- **Android Studio & Android SDK:** Optional; only required for building the Android app (`minSdkVersion 24`, `compileSdkVersion 36`, `targetSdkVersion 36`)

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/mika-glitch10/FreelanceShield.git
cd FreelanceShield
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root for the Vite frontend, and set the OpenAI secret in Supabase for the Edge Function:

| Variable | Scope | Required | Description |
| :--- | :--- | :--- | :--- |
| `VITE_SUPABASE_URL` | Frontend (`.env`) | Yes (for live backend) | Your Supabase project URL (used in `src/lib/supabase.ts` and `src/lib/api.ts`). |
| `VITE_SUPABASE_ANON_KEY` | Frontend (`.env`) | Yes (for live backend) | Your Supabase anonymous/public API key sent in `Authorization` headers. |
| `OPENAI_API_KEY` | Supabase Edge Function | Yes (for live AI) | OpenAI API key used by `supabase/functions/analyze-contract/index.ts` (`gpt-4o-mini`). |
| `Bhumika_API_KEY` | Supabase Edge Function | Optional | Secondary fallback key checked if `OPENAI_API_KEY` is unset. |

Example `.env`:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

> **Note:** If `VITE_SUPABASE_URL` or the Edge Function is unavailable, the frontend automatically falls back to local simulated responses so the UI can still be explored.

### 4. Set up Supabase (Database & Edge Function)

Link your Supabase project, apply the SQL migrations in `supabase/migrations/`, set the OpenAI secret, and deploy the Edge Function:

```bash
supabase link --project-ref your-project-ref
supabase db push
supabase secrets set OPENAI_API_KEY=sk-your-openai-api-key
supabase functions deploy analyze-contract
```

---

## Usage

### Run the Web App

Start the Vite development server:

```bash
npm run dev
```

Expected output:

```text
  VITE v5.4.2  ready in 300 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Build, Typecheck, and Lint

```bash
# Typecheck TypeScript (tsconfig.app.json)
npm run typecheck

# Run ESLint across all TypeScript/TSX files
npm run lint

# Build production bundle to dist/
npm run build

# Preview the production build locally
npm run preview
```

> **Note:** No automated test suite is configured in `package.json`.

### Build for Android (Capacitor)

```bash
npm run build
npx cap sync android
npx cap open android
```

### Edge Function API Endpoints

All AI endpoints are served by `supabase/functions/analyze-contract/index.ts` via `POST` requests routed by the `action` query parameter (`pipeline` by default).

#### Run 3-Pass Contract Analysis (`?action=pipeline`)

```bash
curl -X POST "https://your-project-ref.supabase.co/functions/v1/analyze-contract?action=pipeline" \
  -H "Authorization: Bearer YOUR_SUPABASE_ANON_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "contractText": "FREELANCE SERVICE AGREEMENT... Client shall pay Freelancer within 90 days...",
    "homeJurisdiction": "california",
    "clientJurisdiction": "new_york"
  }'
```

Expected response shape:

```json
{
  "pass1": {
    "contract_type": "Freelance Service Agreement",
    "contract_type_confidence": 0.96,
    "parties": [{ "name": "Client", "role": "Client" }, { "name": "Freelancer", "role": "Freelancer" }],
    "effective_date": "2026-06-15",
    "governing_law": "New York",
    "jurisdiction": "New York",
    "total_clauses": 4,
    "clause_structure": [{ "clause_number": "1", "title": "Payment Terms" }],
    "summary": "Service agreement outlining deliverables and Net-90 compensation terms."
  },
  "pass2": {
    "clauses": [
      {
        "clause_number": "1",
        "title": "Payment Terms",
        "original_text": "Client shall pay Freelancer within 90 days...",
        "simplified_explanation": "You will not be paid until 90 days after invoicing.",
        "risk_level": "HIGH",
        "risk_score": 8,
        "reasoning": "Net-90 terms severely delay cash flow without late-payment penalties.",
        "suggested_fix": "Client shall remit payment within thirty (30) days of invoice receipt."
      }
    ],
    "missing_protections": ["Late payment interest clause"],
    "conflicts": []
  },
  "pass3": {
    "letter_grade": "D",
    "percentage_score": 45,
    "verdict": "This contract heavily favors the client with extended payment terms.",
    "decision": "NEGOTIATE",
    "decision_reasoning": "Multiple high-risk clauses require revision before signing.",
    "confidence_level": 0.9,
    "protections_in_place": [],
    "clauses_to_push_back": ["1"],
    "priority_actions": ["Reduce Net-90 payment terms to Net-30."],
    "risk_breakdown": { "low": 0, "medium": 0, "high": 100, "critical": 0 }
  },
  "contract_text": "FREELANCE SERVICE AGREEMENT..."
}
```

#### Other Supported Actions

| Query Parameter | Required Payload Fields | Description |
| :--- | :--- | :--- |
| `?action=negotiate` | `clause`, `contractText` (optional) | Returns `alternative_clause`, `talking_points`, and `fallback_position`. |
| `?action=simulate` | `clause`, `contractText` (optional) | Returns `worst_case`, `likely_case`, `best_case`, and `trigger`. |
| `?action=ask` | `contractText`, `contractType`, `messages` | Streams assistant responses over `text/event-stream`. |
| `?action=certificate` | `contractTitle`, `lawyerName`, `reviewDate`, `lawyerCredentials`, `riskGrade` | Returns a verified certificate payload with `certificate_id` and `issued_at`. |

---

## Project Structure

```text
FreelanceShield/
├── android/                        # Capacitor native Android project (com.mika.freelanceshield)
├── src/
│   ├── components/
│   │   ├── dashboard/              # Contract upload and paste dashboard (Dashboard.tsx)
│   │   ├── landing/                # Marketing landing page (LandingPage.tsx)
│   │   ├── layout/                 # Header navigation and Footer with legal disclaimer
│   │   ├── settings/               # Home & client jurisdiction settings (SettingsPanel.tsx)
│   │   ├── ui/                     # PipelineProgress, LoadingAnimation, ThemeToggle
│   │   └── workspace/              # Side-by-side Document Viewer, risk helpers, and analysis tabs
│   ├── data/
│   │   └── mockData.ts             # Sample contract text, mock analysis, and supported jurisdictions
│   ├── lib/
│   │   ├── api.ts                  # Edge Function client calls & local fallback simulation
│   │   ├── supabase.ts             # Supabase client initialization
│   │   └── useTheme.ts             # Light/dark theme hook
│   ├── types/
│   │   └── index.ts                # TypeScript interfaces for pipeline, clauses, chat, and settings
│   ├── App.tsx                     # Root state router and pipeline execution controller
│   ├── index.css                   # Tailwind entry point and custom theme variables/animations
│   └── main.tsx                    # React DOM entry point
├── supabase/
│   ├── functions/
│   │   └── analyze-contract/       # Deno Edge Function router for AI analysis & SSE chat
│   └── migrations/                 # PostgreSQL schema, RLS policies, and auth user trigger
├── capacitor.config.ts             # Capacitor app ID, name, and webDir ('dist')
├── eslint.config.js                # ESLint 9 flat configuration
├── index.html                      # HTML entry point with SEO meta tags & theme bootstrap
├── package.json                    # Scripts and dependencies
├── tailwind.config.js              # Tailwind CSS configuration
├── tsconfig.app.json               # TypeScript configuration for src/
└── vite.config.ts                  # Vite bundler configuration
```

---

## Contributing & License

### Contributing

1. Fork the repository and create a feature branch (`git checkout -b feat/your-feature`).
2. Make your changes and verify there are no lint or type errors:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
3. Commit your changes and open a pull request with a clear description of what changed and why.

### License

No `LICENSE` file is currently included in this repository (`package.json` is marked `"private": true`). Add a `LICENSE` file (for example, MIT) before distributing or accepting external open-source contributions.
=======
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
>>>>>>> 6809aab67c078f77b5b5fd32a818cc2b46cd1208
