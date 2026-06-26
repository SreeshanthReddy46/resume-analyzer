# Council.AI ✦ Multi-Agent Resume Analyser & Editor

An advanced, highly animated, and private resume scanning, editing, and ATS optimization suite. Council.AI parses documents locally and runs a structured evaluation pipeline using 7 specialized AI agents to generate real-time feedback and one-click draft updates.

---

## ✦ Design Aesthetics & Tech Stack

The application is built around a **minimalist dark theme** featuring deep charcoal gray backgrounds, crisp white boundaries, terminal typography, and fluid micro-animations powered by GSAP and Framer Motion.

*   **Frontend**: Vite, React 19, GSAP, Framer Motion, Lucide Icons.
*   **Backend**: Python 3.13, FastAPI, PyPDF, Uvicorn, Google Generative AI (Gemini 1.5/2.5 Flash).
*   **Security & Privacy**: local parsing inside the Python runtime environment, secure local browser sandbox API key storage, no server-side telemetry.

---

## ✦ The 7-Agent Council

Our pipeline triggers a parallel multi-agent evaluation grid that scrutinizes every aspect of your CV against your target Job Description (JD):

1.  **Checking Agent (Structural Integrity)**: Audits structural headings, chronological order, and parses for critical missing contacts (LinkedIn, GitHub).
2.  **Mistakes Finder (Syntax & Grammar)**: Conducts lexical scanning to detect punctuation errors, spelling mistakes, typos, and phrasing flaws.
3.  **Reviewer Agent (Role Alignment)**: Checks the strength of job achievements, highlighting weak verbs and verifying metric density.
4.  **Corrector Agent (Auto-Fix Engine)**: Rewrites weak or grammatical errors into strong sentences, preparing them for live patching.
5.  **Suggestion Agent (Impact Maximizer)**: Outlines strategic recommendations to quantify achievements and reframe project impacts.
6.  **ATS Optimizer (Keyword Compliance)**: Cross-checks skill arrays against the target Job Description to highlight critical tech skill gaps.
7.  **Orchestrator (Executive Scoring)**: Coordinates sub-agent outputs, eliminates conflicting feedback, and computes the final ATS readiness score.

---

## ✦ Interactive Components (React Bits)

The landing page features premium, high-fidelity interactive elements integrated from React Bits:
*   **Curved Loop Divider**: A drag-responsive SVG marquee divider separating main panels.
*   **Border Glow**: A pointer-responsive border light highlighting active process cards.
*   **Magic Bento Grid**: A tilt-interactive particle panel showing core benefits.
*   **Card Swap Stack**: An elastic-staged card cycle presenting individual agent duties.
*   **Rotating Text Engine**: Character-staggered slogan rotates detailing active compilers.
*   **Text Type Console**: A cursor-pulsing auto-typer cycling footer titles.
*   **Scrambled Text Proximity Matrix**: A hover-sensitive character scrambler matrix.
*   **Scroll Stack Card Deck**: A 3D-card stacking effect showing sequential analysis phases.
*   **Reviews Loop Marquee**: An infinite left-to-right horizontal scroll track displaying developer reviews, names, and ratings.

---

## ✦ Directory Structure

```text
AI-resume/
├── backend/                  # Python FastAPI Backend
│   ├── agents/               # Multi-agent prompt configurations and orchestrator
│   │   ├── prompts.py
│   │   └── orchestrator.py
│   ├── main.py               # FastAPI endpoints, CORS, PDF ingestion
│   └── requirements.txt      # PyPDF, FastAPI, google-generativeai
│
├── frontend/                 # Vite React Client
│   ├── src/
│   │   ├── components/       # Custom animated landing & workspace components
│   │   │   ├── About.jsx
│   │   │   ├── Agents.jsx
│   │   │   ├── BorderGlow.jsx
│   │   │   ├── BubbleMenu.jsx
│   │   │   ├── CardSwap.jsx
│   │   │   ├── CurvedLoop.jsx
│   │   │   ├── MagicBento.jsx
│   │   │   ├── RotatingText.jsx
│   │   │   ├── Reviews.jsx
│   │   │   ├── Reviews.css
│   │   │   ├── ScrollStack.jsx
│   │   │   ├── ScrollStack.css
│   │   │   ├── ScrambledText.jsx
│   │   │   ├── TextType.jsx
│   │   │   └── Workspace.jsx # Dual column editor, PDF dropzone, and live ATS preview
│   │   ├── App.jsx           # Main router & page assembler
│   │   ├── index.css         # Minimalist color system & print style rules
│   │   └── main.jsx
│   └── package.json
└── README.md                 # Project documentation
```

---

## ✦ Getting Started

### 1. Prerequisites
Ensure you have Python 3.10+ and Node.js 18+ installed on your machine.

### 2. Backend Setup
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the server:
   ```bash
   python main.py
   ```
   *The server runs locally at `http://127.0.0.1:8000`.*

### 3. Frontend Setup
1. Navigate to the `frontend/` directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development client:
   ```bash
   npm run dev
   ```
   *The client runs locally at `http://localhost:5173/`.*

---

## ✦ How to Use the Application

1.  Open the web client at `http://localhost:5173/`.
2.  Click **GET STARTED** to enter the workspace.
3.  *(Optional)* Enter your Gemini API Key in the **CONNECT API** modal. If no key is configured, the system operates in **Demo Sandbox Mode** using cached mockup analysis structures.
4.  Upload your resume PDF or paste the text.
5.  Paste the Job Description (JD) text and click **RUN ANALYSIS COUNCIL**.
6.  Monitor pipeline processing live in the terminal console panel.
7.  Once the scan completes:
    *   Review the circular ATS speedometer, general summary, and suggestions list.
    *   Click **APPLY AUTO-FIX** on corrections to instantly patch fields in the editor.
    *   Toggle **[LIVE_CV_PREVIEW]** to see the print-ready A4 rendering.
    *   Click **EXPORT TO PDF** to download the resume vector document.
