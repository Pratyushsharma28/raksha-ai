# 🛡️ RAKSHA AI – AI-Powered Fraud Detection Platform

**RAKSHA AI** is an AI-powered fraud detection platform designed to help users identify potential online scams, suspicious messages, and malicious URLs. It uses Google's Gemini AI to analyze submitted content, assess potential risks, and provide safety recommendations.

## 🚀 Live Demo

**Website:** https://raksha-new.vercel.app

## 💡 Project Overview

Online fraud and digital scams are becoming increasingly common. Many users struggle to identify fake messages, phishing attempts, fraudulent offers, and suspicious links.

RAKSHA AI aims to make digital safety easier by providing an intelligent platform that analyzes suspicious content and helps users understand potential threats.

## ✨ Key Features

- **AI-Powered Fraud Detection:** Analyzes messages and content to identify possible scams.
- **URL Analysis:** Examines submitted URLs for suspicious characteristics.
- **Risk Score:** Provides a risk score to help users understand the potential danger.
- **Risk Classification:** Categorizes detected risks into understandable classifications.
- **AI-Generated Summary:** Explains why submitted content may be suspicious.
- **Safety Recommendations:** Provides suggestions to help users avoid potential fraud.
- **Lookalike Assessment:** Helps assess suspicious website or brand impersonation.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| TypeScript | Type-safe development |
| Vite | Development and build tool |
| Tailwind CSS | UI styling |
| Node.js | Backend runtime |
| Express.js | Backend API |
| Google Gemini AI | AI-powered content analysis |
| Vercel | Deployment and hosting |
| Git & GitHub | Version control and project management |

## ⚙️ How It Works

1. The user submits a suspicious message or URL.
2. The frontend sends the submitted content to the backend API.
3. The backend processes the request and communicates with Google Gemini AI.
4. The AI analyzes the content and evaluates possible fraud indicators.
5. The platform displays the risk score, classification, explanation, and safety recommendations.

## 📂 Project Structure

```text
RAKSHA-NEW/
│
├── api/
│   └── [...path].ts
│
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   └── ...
│
├── server.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vercel.json
└── README.md
```

## 💻 Installation and Setup

Follow these steps to run RAKSHA AI locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd RAKSHA-NEW
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Get your API key from [Google AI Studio](https://aistudio.google.com/).

**Important:** Never upload your `.env` file or expose your API key publicly.

### 5. Start the Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:3000
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks API health |
| POST | `/api/analyze` | Analyzes suspicious text or content |
| POST | `/api/analyze-url` | Analyzes a submitted URL |

## 🔐 Security

- API credentials are stored in environment variables.
- AI requests are handled through the backend rather than exposing the API key in frontend code.
- The platform provides risk assessments and recommendations, not guaranteed fraud verification.

## 🎯 Project Objective

The main objective of RAKSHA AI is to use Artificial Intelligence to improve awareness of online fraud and help people make safer digital decisions.

## 🔮 Future Improvements

- Real-time phishing website detection.
- Browser extension integration.
- Improved fraud detection accuracy.
- More advanced URL and domain reputation analysis.
- Multi-language scam detection.
- Fraud reporting and awareness features.

## 👨‍💻 Developer

**Pratyush Sharma**

Interested in Artificial Intelligence, Full-Stack Development, and building technology-driven solutions to real-world problems.

---

⭐ If you find this project interesting, consider giving the repository a star!

**RAKSHA AI – Stay Alert. Stay Protected.** 🛡️
