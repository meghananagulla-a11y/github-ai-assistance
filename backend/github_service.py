import re
import base64
import os
import httpx
from typing import Dict, Any, Tuple, Optional
from dotenv import load_dotenv

load_dotenv()

GITHUB_TOKEN = os.getenv("GITHUB_TOKEN", "").strip()

def extract_owner_repo(url: str) -> Tuple[str, str]:
    """
    Extract owner and repository name from various GitHub URL formats.
    Examples:
        - https://github.com/fastapi/fastapi
        - https://github.com/fastapi/fastapi.git
        - github.com/fastapi/fastapi/
    """
    clean_url = url.strip().rstrip('/')
    if clean_url.endswith('.git'):
        clean_url = clean_url[:-4]
    
    pattern = r'(?:https?://)?(?:www\.)?github\.com/([^/]+)/([^/]+)'
    match = re.search(pattern, clean_url)
    
    if not match:
        raise ValueError("Invalid GitHub URL format. Please enter a valid URL like: https://github.com/owner/repository")
    
    owner, repo = match.group(1), match.group(2)
    return owner, repo

async def fetch_repository_info(owner: str, repo: str) -> Dict[str, Any]:
    """
    Fetch repository details and README content from the GitHub REST API.
    """
    headers = {
        "Accept": "application/vnd.github.v3+json",
        "User-Agent": "GitHub-Repo-Assistant-App"
    }
    
    if GITHUB_TOKEN and GITHUB_TOKEN != "your_github_token_here":
        headers["Authorization"] = f"token {GITHUB_TOKEN}"

    async with httpx.AsyncClient(timeout=15.0) as client:
        # Fetch basic repository data
        repo_url = f"https://api.github.com/repos/{owner}/{repo}"
        repo_resp = await client.get(repo_url, headers=headers)
        
        if repo_resp.status_code == 404:
            raise ValueError(f"Repository '{owner}/{repo}' not found. Please ensure it is a public repository.")
        elif repo_resp.status_code == 403:
            raise ValueError("GitHub API rate limit exceeded or access forbidden. Please check your GITHUB_TOKEN.")
        elif repo_resp.status_code != 200:
            raise ValueError(f"Failed to fetch repository metadata from GitHub (HTTP {repo_resp.status_code}).")
            
        repo_data = repo_resp.json()
        
        # Fetch README content
        readme_url = f"https://api.github.com/repos/{owner}/{repo}/readme"
        readme_resp = await client.get(readme_url, headers=headers)
        
        readme_content = ""
        if readme_resp.status_code == 200:
            readme_data = readme_resp.json()
            raw_content = readme_data.get("content", "")
            encoding = readme_data.get("encoding", "")
            
            if encoding == "base64" and raw_content:
                try:
                    readme_content = base64.b64decode(raw_content).decode("utf-8", errors="ignore")
                except Exception:
                    readme_content = raw_content
            else:
                readme_content = raw_content

        # Build clean formatted result
        owner_info = repo_data.get("owner", {})
        avatar_url = owner_info.get("avatar_url", "")
        
        formatted_details = {
            "name": repo_data.get("name", repo),
            "owner": repo_data.get("owner", {}).get("login", owner),
            "description": repo_data.get("description") or "No description provided.",
            "language": repo_data.get("language") or "Not specified",
            "stars": repo_data.get("stargazers_count", 0),
            "forks": repo_data.get("forks_count", 0),
            "open_issues": repo_data.get("open_issues_count", 0),
            "updated_at": repo_data.get("updated_at", "")[:10] if repo_data.get("updated_at") else "",
            "avatar_url": avatar_url,
            "topics": repo_data.get("topics", []),
            "readme_preview": readme_content[:1500] + ("..." if len(readme_content) > 1500 else ""),
            "full_readme": readme_content,
            "html_url": repo_data.get("html_url", f"https://github.com/{owner}/{repo}")
        }
        
        return formatted_details
