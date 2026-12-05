# Jan Prayas (AMGRS) — AI Multimodal Grievance Redressal System

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.0-61dafb)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1-38b2ac)](https://tailwindcss.com/)
[![Vercel Ready](https://img.shields.io/badge/Deploy-Vercel-black)](https://vercel.com)

**Jan Prayas (जनप्रयास)** is a full-stack, asynchronous multimodal civic grievance intake, automated departmental triage, and GIS dispatch platform built for municipal governance and Mission BHASHINI multilingual accessibility.

🔗 **Live Deployment:** https://amgrs-janprayas.vercel.app/

Citizens across India can file municipal complaints via **live voice speech**, **document/evidence photographs**, or **direct multilingual text**. Submissions are processed through a hybrid **Google Gemini (`@google/genai`) + deterministic 11-language Indic NLP classifier**, assigned urgency tiers and SLA windows, pinned onto an interactive GIS map, and exported as official PDF dispatch dossiers.

---

## 🔄 System Architecture Flowchart

```mermaid
flowchart TD
    User["Citizen / Duty Officer (Browser UI)"] --> Voice["Voice Intake (Web Audio FFT + Web Speech API)"]
    User --> Doc["Photo / Document Intake (Petition Image / PDF)"]
    User --> Text["Multilingual Text Intake (11 Indic Languages)"]

    Voice --> Ops["Operations Ingestion Suite (OperationsPage.tsx)"]
    Doc --> Ops
    Text --> Ops

    Ops -->|"POST /api/v1/analyze-grievance"| API["Express / Vercel / FastAPI Backend"]
    API -->|"GEMINI_API_KEY configured"| Gemini["Google Gemini Multimodal Engine (ASR / OCR / Zero-Shot)"]
    Gemini -->|"Extracted Text + Initial Dept"| Classifier["Shared Indic Triage Classifier (triageClassifier.ts)"]

    Ops -->|"Offline / Unkeyed Fallback"| Classifier

    Classifier -->|"Power & Electricity"| DeptPower["Power & Electricity Queue (Tier-1: < 15 MIN / < 1 HR)"]
    Classifier -->|"Water Resources"| DeptWater["Water Resources Queue (Tier-1/2: < 1 HR / < 4 HR)"]
    Classifier -->|"Roads & Infrastructure"| DeptRoads["Roads & Infrastructure Queue (Tier-1/2: < 1 HR / < 4 HR)"]
    Classifier -->|"Public Health & Sanitation"| DeptSanit["Public Health & Sanitation Queue (Tier-1/2: < 1 HR / < 4 HR)"]

    DeptPower --> State["GrievanceContext + Firebase Auth / Firestore"]
    DeptWater --> State
    DeptRoads --> State
    DeptSanit --> State

    State --> Map["IncidentLocationMap (Leaflet / Google Maps + GPS)"]
    State --> PDF["Official Dispatch Dossier (pdfGenerator.ts)"]
    State --> Alerts["SMS & Email Alert Drawer / Modal"]
```

---

## 🧠 Hybrid Indic Triage & Safety-Override Flow

```mermaid
flowchart TD
    Input["Normalized Grievance Text (Voice Transcript / OCR / Direct Text)"] --> Tokenize["Lowercase + Script Detection"]
    Tokenize --> Boundary["ASCII Word-Boundary Match + Native Indic Substring Match (467 Keywords)"]

    Boundary --> ScoreP["Score Power & Electricity (124 terms)"]
    Boundary --> ScoreW["Score Water Resources (119 terms)"]
    Boundary --> ScoreR["Score Roads & Infrastructure (102 terms)"]
    Boundary --> ScoreS["Score Public Health & Sanitation (122 terms)"]

    ScoreP --> Disambig["Disambiguate Compound Phrases (e.g. 'traffic light' vs 'street light')"]
    ScoreW --> Disambig
    ScoreR --> Disambig
    ScoreS --> Disambig

    Disambig --> Compare{"Highest Score >= 4?"}
    Compare -->|"Yes"| Override["Assign / Override to Highest-Scoring Department"]
    Compare -->|"No (Scores = 0)"| Fallback["Keep Hinted Dept or Default Fallback"]

    Override --> Urgency["Compute Urgency Score (0-100) & SLA Tier"]
    Fallback --> Urgency
    Urgency --> Output["Output: Department + Urgency Tier + SLA Window + Confidence"]
```

---

## 🏛️ Key Features

- **Tri-Modal Ingestion Suite**:
  - 🎙️ **Voice Grievance Intake**: Real-time Web Audio API FFT symmetric equalizer (`VoiceWaveCanvas`) and `SpeechRecognition` live transcription across 9 selectable Indic voice locales (`hi-IN`, `mr-IN`, `bn-IN`, `ta-IN`, `te-IN`, `kn-IN`, `gu-IN`, `pa-IN`, `ml-IN`).
  - 📷 **Photo / Document OCR**: Multipart file upload with visual extraction preview and multimodal Gemini OCR analysis.
  - ✍️ **Multilingual Text Intake**: Instant processing across **English, Hinglish, Hindi (Devanagari), Marathi, Bengali, Tamil, Telugu, Kannada, Gujarati, Punjabi, and Malayalam**.
- **Hybrid Civic Routing & Safety Override (`triageClassifier.ts`)**:
  - Single shared classifier powering both client fallback (`GrievanceContext.tsx`) and backend safety verification (`server.ts`).
  - Deterministic classification across **4 Municipal Departments**: *Power & Electricity*, *Water Resources*, *Roads & Infrastructure*, and *Public Health & Sanitation*.
- **GIS Geolocation & Live Incident Map**:
  - Interactive Leaflet / Google Maps visualization with live browser GPS lock and reverse-geocoded street/ward sync.
- **Official PDF Dispatch Dossiers & Notifications**:
  - Printable A4 grievance dossier generation (`pdfGenerator.ts`) and SMS/Email alert previews.
- **Role-Based Auth & Validation**:
  - Firebase Auth (Email/Password + Google, Microsoft, Apple OAuth) + Firestore security rules + Zod schema validation (`validation.ts`).

---

## 📊 Automated Evaluation & Benchmark Metrics (`npm run eval`)

Evaluated locally via [`scripts/evaluate-triage.ts`](scripts/evaluate-triage.ts) on **88 balanced, labeled civic grievances** (22 per department across 11 languages):

| Metric | Measured Result |
|---|---|
| **Overall Accuracy (88 samples)** | **`92.05%` (`81 / 88`)** |
| **Standard Indic Split (76 samples, all 11 languages)** | **`100.00%` (`76 / 76`)** |
| **Unseen Zero-Shot Paraphrase Split (12 hard synonym cases)** | **`41.67%` (`5 / 12`)** *(motivates Gemini live mode)* |
| **Macro Precision / Recall / F1-Score** | **`94.0%` / `92.0%` / `92.4%`** |

> Note: System Health and Pipeline telemetry dashboards display simulated architectural reference targets for demonstration; the table above reports actual empirically tested numbers from `npm run eval`.

---

## 📂 Project Structure

```
├── api/                         # Vercel Serverless Function entrypoint (/api/*)
├── fastapi-backend/             # Optional Python FastAPI service (Mission BHASHINI)
├── public/                      # Static assets, branding emblems, sector imagery
├── scripts/
│   └── evaluate-triage.ts       # 88-sample multilingual classifier evaluation suite
├── src/
│   ├── components/              # UI components (VoiceWaveCanvas, IncidentLocationMap, Cards, AuthUserIcon)
│   ├── pages/                   # Views (Overview, Operations, CivicSectors, SystemHealth, Docs, Login, Profile)
│   ├── store/                   # Global GrievanceContext state & auth/Firestore sync
│   ├── utils/
│   │   ├── triageClassifier.ts  # Shared 11-language weighted Indic classifier & SLA scorer
│   │   ├── pdfGenerator.ts      # Official A4 dossier generator
│   │   └── validation.ts        # Zod auth validation schemas
│   ├── types.ts                 # Shared TypeScript interfaces & types
│   ├── App.tsx                  # Main application layout & navigation controller
│   └── main.tsx                 # React DOM mount point
├── server.ts                    # Full-stack Node.js Express + Vite server
├── firestore.rules              # Firestore role-based access control rules
├── vercel.json                  # Vercel SPA rewrites & serverless configuration
├── vite.config.ts               # Vite build configuration with Tailwind CSS v4
└── package.json                 # Dependencies and npm scripts
```

---

## 🚀 Quick Start & Commands

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (optional for offline fallback, required for live Gemini API)
cp .env.example .env

# 3. Start full-stack dev server (http://localhost:3000)
npm run dev

# 4. Run 88-sample multilingual classifier evaluation
npm run eval

# 5. Evaluate live Gemini zero-shot endpoint (requires GEMINI_API_KEY in .env)
npx tsx scripts/evaluate-triage.ts --live-api

# 6. Type-check and build for production
npm run lint
npm run build
```

---

## 🛡️ Data Protection & Privacy

Governed under the **Digital Personal Data Protection Act (DPDPA) 2023** and **Mission BHASHINI** guidelines. Citizen voice recordings and identity documents are processed ephemerally in memory without unauthorized third-party persistence.
