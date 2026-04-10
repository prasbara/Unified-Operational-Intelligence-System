# 🦾 UOIS: Unified Operational Intelligence System

> **Research-Grade Enterprise AI Decision Intelligence Platform**

UOIS (Unified Operational Intelligence System) is a state-of-the-art Business Intelligence (BI) platform designed for executive-level decision-making. By synthesizing complex operational variables across Finance, Workforce, and Logistics, UOIS provides calm, actionable strategic insights powered by the Groq Llama-3 neural core.

![UOIS Dashboard Mockup](https://raw.githubusercontent.com/linear/linear/main/packages/web/public/og.png) *(Note: Placeholder for actual dashboard screenshot)*

---

## 🏛️ System Architecture

UOIS is built on a **Clean MVP Architecture** that prioritizes stability, maintainability, and high-performance data flow.

- **Frontend**: Next.js 16 (App Router + Turbopack)
- **Styling**: Tailwind CSS v4 (Custom Enterprise Design System)
- **State Management**: React Context API (Consolidated Operational State)
- **AI Core**: Groq SDK (Llama-3.3-70B-Versatile)
- **Animations**: Framer Motion (Research-Grade Micro-animations)
- **Icons**: Lucide React

---

## 🚀 Key Frameworks

### 📈 Financial Planning Intelligence
- **Pattern Analysis**: Deep synthesis of transaction sequences to detect operational deviations.
- **Trend Forecasting**: Predictive capital trajectory mapping.
- **Invoice Synthesis**: Automated semantic categorization of procurement documents.

### 👥 Workforce Strategy Intelligence
- **Roster Optimization**: Aligning human capital with operational demand signals.
- **Sentiment Mapping**: Qualitative synthesis of organizational wellness and burnout risks.

### 📦 Supply Logistics Intelligence
- **Procurement Path**: Stock velocity analysis and adaptive acquisition guidance.
- **Asset Stability**: Strategic predictive maintenance and roadmap synthesis.

---

## 🧠 Strategic AI Philosophy

Unlike traditional "Alert-based" monitoring, UOIS follows a **Calm Advisory Tone**:
- **Terminological Strictness**: Uses *Strategic Insights* instead of Alerts, and *Operational Deviations* instead of Anomalies.
- **Executive-Grade JSON**: All AI outputs follow a strictly standardized contract `{ summary, insights, risks, recommendations, confidence }`.
- **Non-Blocking Pipeline**: Direct, stateless AI service calls for maximum reliability.

---

## 🛠️ Installation & Setup

### 1. Prerequisites
- Node.js 20+ 
- npm or pnpm
- Groq API Key

### 2. Environment Configuration
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_GROQ_API_KEY=your_groq_api_key_here
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Initiate Development Server
```bash
npm run dev
```

### 5. Production Build
```bash
npm run build
npm start
```

---

## 📑 Project Structure

```text
src/
├── app/                  # Next.js App Router (Dashboard, Finance, Inventory, etc.)
├── components/           # Core UI/UX Components
│   ├── auth/             # Session & Identity Management
│   ├── layout/           # Persistent Navigation Framework
│   └── ui/               # Design System Tokens
├── context/              # Consolidated State Management (DataContext)
├── services/             # Stateless AI Architecture (aiService.ts)
└── styles/               # Global Design System
```

---

## 🛡️ Security & RBAC
UOIS implements a **Session-Managed Identity Framework**:
- **Persistent Sessions**: JWT/Token simulation with LocalStorage fallback.
- **Strategic Roles**: Native support for *Senior Intelligence Strategist* tier with full operational visibility.

---

## 🤝 Contribution Standard
UOIS maintains research-grade code standards:
- **Typed Everywhere**: Strict TypeScript enforcement.
- **Standardized AI Contracts**: No fragmented AI abstraction layers.
- **Clean Architecture**: Follow the *Input -> Service -> State -> UI* flow.

---

## ⚖️ License
Enterprise Internal License. Proprietary to Unified Operational Intelligence Ecosystem.

---

> [!TIP]
> **Pro Tip**: Use the "Sync Global Strategy" on the Executive Overview to correlate data from all three modules for a master strategic synthesis.

> [!IMPORTANT]
> **Neural Core Requirement**: Ensure your Groq API key has sufficient rate-limits for the Llama-3.3-70B model to ensure seamless synthesis.
