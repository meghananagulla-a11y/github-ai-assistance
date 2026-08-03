# 🤖 AI GitHub Repository Assistant

An AI-powered web application that generates structured, executive summaries for any public GitHub repository using **FastAPI**, **Groq API (Llama 3.3 70B)**, **GitHub REST API**, and **React + Tailwind CSS**.

![AI GitHub Repository Assistant Preview](https://img.shields.io/badge/FastAPI-0.111-009688?style=for-the-badge&logo=fastapi)
![Groq](https://img.shields.io/badge/Groq_AI-Llama_3.3_70B-f50537?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.3-38B2AC?style=for-the-badge&logo=tailwind-css)

---

## 🌟 Key Features

- 🔍 **Instant GitHub Repository Analysis**: Enter any public repository URL (e.g. `https://github.com/fastapi/fastapi`).
- ⚡ **Groq AI Summaries**: Uses `llama-3.3-70b-versatile` to produce dynamic Markdown summaries covering:
  - 📌 Project Overview
  - 🎯 Purpose
  - ⭐ Main Features
  - 🛠️ Technologies Used
  - ⚙️ How the Project Works
  - 💡 Key Benefits
  - 👥 Who Can Use It
  - 🏁 Simple Conclusion
- 📊 **Repository Metrics**: Displays owner avatar, stargazers count, forks, open issues count, primary programming language, topics, and last updated date.
- 📖 **README Preview Drawer**: Expandable modal/accordion to view raw README text.
- 📋 **Copy & Download**: One-click copy summary to clipboard or export as a `.md` document.
- 🌙 **Dark Mode Support**: Seamless dark/light theme switching with automatic system/user preference memory.
- ⚡ **Resilient Fallback Mode**: Gracefully produces structured template summaries if Groq API key is missing or rate limited.

---

## 📂 Project Structure

```text
git hub/
├── backend/
│   ├── main.py              # FastAPI server & route handlers
│   ├── github_service.py    # GitHub REST API client & URL parser
│   ├── groq_service.py      # Groq AI client (Llama 3.3 70B) & fallback summary engine
│   ├── models.py            # Pydantic schemas for request/response models
│   ├── requirements.txt     # Python backend dependencies
│   └── .env                 # API key configuration
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchBar.jsx  # Search bar component with URL validation
│   │   │   ├── RepoCard.jsx   # Repository metrics & avatar card
│   │   │   └── SummaryCard.jsx# Markdown summary output & export buttons
│   │   ├── App.jsx            # Main React layout & dark mode state
│   │   └── api.js             # Axios API client
│   ├── index.html             # Standalone React frontend entry point
│   ├── package.json           # Frontend NPM dependencies
│   └── tailwind.config.js     # Tailwind CSS configuration
└── README.md
```

---

## 🚀 Quick Start Guide

### Prerequisites
- Python 3.9+ installed on your system.

### 1. Install Backend Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment Variables
Edit `backend/.env`:
```env
GITHUB_TOKEN=your_github_token_here
GROQ_API_KEY=your_groq_api_key_here
```
*(Note: If `GROQ_API_KEY` is omitted, the application will use built-in structured repository analysis fallback).*

### 3. Launch Application Server
From the root directory or `backend/` directory:
```bash
python backend/main.py
```
Open your browser at **`http://localhost:8000`** to view and use the complete app!

---

## 📡 API Reference

### `POST /summarize`

**Request Body:**
```json
{
  "repo_url": "https://github.com/fastapi/fastapi"
}
```

**Response Output:**
```json
{
  "repository": {
    "name": "fastapi",
    "owner": "fastapi",
    "description": "FastAPI framework, high performance, easy to learn, fast to code, ready for production",
    "language": "Python",
    "stars": 78500,
    "forks": 6200,
    "open_issues": 320,
    "updated_at": "2026-08-01",
    "avatar_url": "https://avatars.githubusercontent.com/u/13258494",
    "topics": ["fastapi", "python", "asyncio", "pydantic"],
    "readme_preview": "# FastAPI...",
    "html_url": "https://github.com/fastapi/fastapi"
  },
  "summary": "# 🚀 Repository AI Summary: fastapi/fastapi..."
}
```

### `GET /health`
Returns `{"status": "ok", "message": "AI GitHub Repository Assistant API is running!"}`.
