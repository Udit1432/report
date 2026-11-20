# 🛡️ Cybercrime Complaint & FIR Assistance Portal

A production-ready **Next.js** application featuring a multilingual conversational assistant that guides cybercrime victims through the crucial information required for an official police complaint and structures it into a standard FIR (First Information Report) format for review and submission under the **Information Technology Act, 2000** and **Bharatiya Nyaya Sanhita (BNS) / IPC**.

---

## 🌟 Key Features

1. **Multilingual Conversational AI Assistant (`ChatAssistant`)**:
   - Empathetic step-by-step guidance designed specifically for stressed cybercrime victims.
   - Supports 6 languages: **English**, **हिंदी (Hindi)**, **Español (Spanish)**, **বাংলা (Bengali)**, **मराठी (Marathi)**, and **தமிழ் (Tamil)**.
   - Automatically parses incident details (crime category, platform, suspect phone/UPI, transaction UTR, narrative) into structured legal data.
   - Built-in speech-to-text / voice dictation support.

2. **Official Police FIR / Complaint Live Preview (`FIRPreview`)**:
   - Generates an official police complaint draft addressed to the Station House Officer (SHO) / Cyber Crime Police Cell.
   - Auto-cites relevant statutory provisions:
     - **Section 66C & 66D IT Act 2000** (Identity Theft & Cheating by Personation using computer resource)
     - **Section 66E & 67 IT Act** (Privacy violation & obscene electronic content)
     - **Section 318(4) BNS / Section 420 IPC** (Cheating & Dishonestly inducing delivery of property)
     - **Section 91 & 102 CrPC** (Bank account freezing orders)
   - Features: **Print formatted police copy**, **Copy text to clipboard**, and **Download**.

3. **Modular Component Architecture**:
   Organized across dedicated folders matching Next.js best practices:
   - `components/Navbar/`: Top branding, emergency 1930 hotlink, language switcher, and tab navigation.
   - `components/Hero/`: Reassuring hero section with the 3 Golden Steps and quick crime category filters.
   - `components/ChatAssistant/`: Interactive conversational assistant with quick answer buttons and progress tracker.
   - `components/ComplaintForm/`: Direct form editing interface with multi-transaction row support.
   - `components/FIRPreview/`: Official legal document preview with watermark, legal sections, and signature box.
   - `components/EvidenceVault/`: Digital evidence attachment and cataloging under Section 65B of the Indian Evidence Act.
   - `components/StatusTracker/`: Real-time complaint tracking with multi-stage investigation timeline.
   - `components/EmergencyCard/`: Emergency helplines (1930, 112, 1091) and anti-recovery scam warnings.
   - `components/SubmissionModal/`: Generates official acknowledgment token (e.g. `CYB-2026-98104`).
   - `Component/`: Reusable UI buttons and custom styling (`button.js`, `button.css`).

---

## 🚀 Getting Started

### 1. Start the Development Server
```bash
npm run dev
```

### 2. Open in Browser
Visit [http://localhost:3000](http://localhost:3000) to view the portal.

### 3. Production Build
```bash
npm run build
npm run start
```

