# AI Interview Strategy Planner & Resume Engineer

An intelligent, enterprise-grade Generative AI full-stack application that acts as a comprehensive technical interview preparation partner. The system uses advanced large language models (LLMs) to ingest target Job Descriptions (JD), raw User Resumes, and optional Self-Descriptions to generate highly customized, structured interview guides, technical/behavioral mock questions, dynamic daily preparation plans, and an ATS-friendly, targeted professional resume.

---

## 🚀 Key Features

- **Context-Aware Skill-Gap Analysis:** Dynamically evaluates a user's current competencies against a targeted Job Description, establishing explicit technical shortfalls labeled with precise severity metrics (`Low`, `Medium`, `High`).
- **Structured GenAI Output Mapping:** Bridges standard AI hallucinations by enforcing rigid JSON schemas on Google Gemini, producing predictable, programmatic data arrays directly bindable to the database layer.
- **Dynamic 7-Day Roadmapping:** Tailors an exact, granular preparation schedule containing daily key focus structures and itemized action tasks.
- **Token Blacklisting Mechanism (Advanced Auth):** Enhances bare token deletion by implementing database-backed stateless JWT tracking blocks inside the backend architecture to mitigate replay attacks on public/unauthenticated endpoints.
- **Dynamic Dynamic PDF Compilation (Puppeteer Pipeline):** Injects curated resume profiles directly into custom styled HTML documents, spin-locks background chromium renderers to output print-ready, professional PDFs seamlessly downloaded at user execution.

---

## 🛠️ Tech Stack & Architecture

### **Backend Architecture**
- **Runtime & Framework:** Node.js, Express.js
- **Database Model:** MongoDB Atlas (Mongoose ODM layer)
- **Generative AI Core:** Google GenAI SDK (Enforcing `@Google/genai` response tracking on Gemini 2.5 Flash / 3 Flash Preview)
- **File System Processing:** Multer (Memory Storage Buffers), `pdf-parse` (Uint8Array parsing streams)
- **System Engines:** Headless Chromium through Puppeteer (In-memory page-to-buffer mapping architectures)

### **Frontend Four-Layer Engineering Architecture**
The client workspace adheres strictly to a clean, isolated **Four-Layer Structural Pattern** ensuring maximum scalability and minimal component-bloat:
1. **UI Layer (`/pages`, `/components`):** Pure rendering view modules focused solely on paint operations and client neviation trees.
2. **Hook Layer (`/hooks`):** Custom state orchestration modules managing the asynchronous timing matrices between local UI blocks and background APIs.
3. **State Layer (`/context`):** Multi-context state stores serving core system hooks and managing client ref-hydration workflows.
4. **API Layer (`/services`):** Isolated Axios instances mapped directly with structural backend schemas (e.g., configuring explicit `withCredentials: true` flags).

---

## 📋 Prerequisites

Before initializing the workspace, ensure you possess:
- **Node.js:** v18.x or greater installed locally
- **MongoDB Atlas Account:** Access credentials to an isolated deployment cluster
- **Google AI Studio Key:** A valid production API key fetched via Google AI Studio

---