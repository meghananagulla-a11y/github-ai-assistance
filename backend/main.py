import os
import uvicorn
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from models import RepoUrlRequest, RepoSummaryResponse, RepoDetails, ErrorResponse
from github_service import extract_owner_repo, fetch_repository_info
from groq_service import generate_ai_summary

app = FastAPI(
    title="AI GitHub Repository Assistant API",
    description="API for fetching GitHub repository metadata and generating AI-powered summaries using Groq API (Llama 3.3 70B).",
    version="1.0.0"
)

# Enable CORS for cross-origin frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health", tags=["Health"])
async def health_check():
    """Health check endpoint to ensure backend server is operational."""
    return {"status": "ok", "message": "AI GitHub Repository Assistant API is running!"}

@app.post(
    "/summarize",
    response_model=RepoSummaryResponse,
    responses={400: {"model": ErrorResponse}, 500: {"model": ErrorResponse}},
    tags=["Summary"]
)
async def summarize_repository(payload: RepoUrlRequest):
    """
    Validate repository URL, fetch GitHub data, and generate an AI-powered summary.
    """
    url = payload.repo_url.strip()
    if not url:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Repository URL cannot be empty."
        )

    # Step 1: Extract Owner & Repository Name
    try:
        owner, repo = extract_owner_repo(url)
    except ValueError as val_err:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(val_err)
        )

    # Step 2: Fetch Repository Details from GitHub API
    try:
        repo_data = await fetch_repository_info(owner, repo)
    except ValueError as fetch_err:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(fetch_err)
        )
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An unexpected error occurred while communicating with GitHub API: {str(exc)}"
        )

    # Step 3: Generate AI Summary via Groq API
    try:
        summary_markdown = await generate_ai_summary(repo_data)
    except Exception as ai_err:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to generate AI summary: {str(ai_err)}"
        )

    # Construct response
    details = RepoDetails(
        name=repo_data["name"],
        owner=repo_data["owner"],
        description=repo_data["description"],
        language=repo_data["language"],
        stars=repo_data["stars"],
        forks=repo_data["forks"],
        open_issues=repo_data["open_issues"],
        updated_at=repo_data["updated_at"],
        avatar_url=repo_data["avatar_url"],
        topics=repo_data["topics"],
        readme_preview=repo_data["readme_preview"],
        html_url=repo_data["html_url"]
    )

    return RepoSummaryResponse(
        repository=details,
        summary=summary_markdown
    )

# Mount frontend static directory if present
frontend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend"))
if os.path.exists(frontend_dir):
    app.mount("/static", StaticFiles(directory=frontend_dir), name="static")

@app.get("/")
async def serve_index():
    index_path = os.path.join(frontend_dir, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return {"message": "AI GitHub Repository Assistant API. Access /docs for API documentation."}

if __name__ == "__main__":
    print("Starting AI GitHub Repository Assistant backend on http://localhost:8000 ...")
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
