import os
from typing import Dict, Any
from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY", "").strip()

def generate_fallback_summary(repo_data: Dict[str, Any]) -> str:
    """
    Generate a clean structured markdown summary using repository metadata 
    and parsed README if Groq API key is unavailable or fails.
    """
    name = repo_data.get("name", "Repository")
    owner = repo_data.get("owner", "Owner")
    desc = repo_data.get("description", "No description provided.")
    lang = repo_data.get("language", "General Software")
    stars = repo_data.get("stars", 0)
    forks = repo_data.get("forks", 0)
    topics = ", ".join(repo_data.get("topics", [])) or "None specified"
    readme = repo_data.get("full_readme", "").strip()

    readme_snippet = readme[:1000] if readme else "No README file found in this repository."

    return f"""# 🚀 Repository AI Summary: {owner}/{name}

## 📌 Project Overview
**{name}** is an open-source project created by **[{owner}](https://github.com/{owner})**.
* **Primary Language:** `{lang}`
* **Stargazers:** ⭐ {stars:,} | **Forks:** 🍴 {forks:,}
* **Description:** {desc}

## 🎯 Purpose
The primary purpose of **{name}** is to provide a `{lang}` based solution for developers. It addresses core workflow requirements described as: *"{desc}"*.

## ⭐ Main Features
- **Core Functionality:** Written in `{lang}` with optimized performance and clean structure.
- **Community Interest:** Attracted over {stars:,} stars and {forks:,} forks on GitHub.
- **Categorization Topics:** {topics}
- **Documentation:** Accompanied by standard repository documentation and instructions.

## 🛠️ Technologies Used
- **Primary Language:** {lang}
- **Ecosystem Topics:** {topics}
- **Platform:** GitHub Open Source Ecosystem

## ⚙️ How the Project Works
Based on repository structure:
1. Developers clone or install the `{name}` codebase.
2. The core logic handles tasks defined in the `{lang}` implementation.
3. Execution flow follows entrypoints documented in the repository.

```
+------------------------------------------------------+
|             {owner}/{name} Architecture              |
+------------------------------------------------------+
|  [Input / Request] ---> [{lang} Engine] ---> [Output] |
+------------------------------------------------------+
```

### README Excerpt Preview:
> {readme_snippet[:400]}...

## 💡 Key Benefits
- **Open Source:** Free to use, inspect, modify, and integrate into custom applications.
- **Extensible:** Flexible codebase structure encouraging community pull requests and forks.
- **Modular:** Structured specifically around `{lang}` best practices.

## 👥 Who Can Use It
- **Software Engineers & Developers:** Looking to leverage or build upon `{name}`.
- **Open Source Contributors:** Interested in expanding `{lang}` tools.
- **Students & Researchers:** Studying software patterns implemented by `{owner}`.

## 🏁 Simple Conclusion
**{name}** is a valuable `{lang}` repository with an active GitHub footprint. It provides a solid foundation for developers seeking to implement or explore modern open-source solutions.
"""

async def generate_ai_summary(repo_data: Dict[str, Any]) -> str:
    """
    Generate an AI-powered repository summary using the Groq API (Llama 3.3 70B model).
    Falls back gracefully if GROQ_API_KEY is missing or fails.
    """
    if not GROQ_API_KEY or GROQ_API_KEY == "your_groq_api_key_here":
        print("INFO: GROQ_API_KEY not configured. Using structured metadata fallback generator.")
        return generate_fallback_summary(repo_data)

    try:
        from groq import Groq
        client = Groq(api_key=GROQ_API_KEY)
        
        name = repo_data.get("name", "")
        owner = repo_data.get("owner", "")
        desc = repo_data.get("description", "")
        lang = repo_data.get("language", "")
        stars = repo_data.get("stars", 0)
        forks = repo_data.get("forks", 0)
        topics = ", ".join(repo_data.get("topics", []))
        readme = repo_data.get("full_readme", "")[:3500]  # Limit length for prompt efficiency

        prompt = f"""
You are an expert AI Software Architect and Code Reviewer.
Analyze the following GitHub repository metadata and README text to generate a comprehensive, highly readable, structured Markdown summary.

### REPOSITORY INFORMATION:
- Name: {name}
- Owner: {owner}
- Description: {desc}
- Primary Language: {lang}
- Stars: {stars} | Forks: {forks}
- Topics: {topics}

### README CONTENT:
```
{readme if readme else "No README content provided."}
```

### REQUIRED FORMAT:
Generate the output strictly in well-formatted Markdown with the following exact section headings:

# 🚀 Repository AI Summary: {owner}/{name}

## 📌 Project Overview
(Provide a clear 2-3 paragraph overview of what the repository is, its main goal, and background context.)

## 🎯 Purpose
(Explain the main problem this project solves and why it was built.)

## ⭐ Main Features
(List the key features as bullet points with bold titles.)

## 🛠️ Technologies Used
(Detail languages, frameworks, libraries, tools, and platforms used.)

## ⚙️ How the Project Works
(Explain the architectural workflow, step-by-step setup or execution flow, and how components interact.)

## 💡 Key Benefits
(Explain why developers or users should choose this repository, highlighting performance, developer experience, scalability, or novelty.)

## 👥 Who Can Use It
(Target audience, e.g. frontend devs, data engineers, beginners, enterprise teams.)

## 🏁 Simple Conclusion
(A concise final wrap-up statement summarizing the project's impact and future potential.)

Use professional tone, emojis, bold highlights, clear markdown code blocks, and lists. Do not wrap output in ```markdown block. Return raw markdown text directly.
"""

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": "You are a world-class AI code analyst that generates stunning GitHub repository summaries in Markdown format."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.3,
            max_tokens=2500,
        )

        content = response.choices[0].message.content.strip()
        if content:
            return content
        else:
            return generate_fallback_summary(repo_data)

    except Exception as e:
        print(f"WARNING: Groq API call failed ({str(e)}). Falling back to template summary.")
        return generate_fallback_summary(repo_data)
