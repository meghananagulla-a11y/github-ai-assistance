from pydantic import BaseModel, Field
from typing import List, Optional

class RepoUrlRequest(BaseModel):
    """Request schema containing the GitHub repository URL."""
    repo_url: str = Field(..., example="https://github.com/fastapi/fastapi", description="Public GitHub Repository URL")

class RepoDetails(BaseModel):
    """Structured details extracted from GitHub REST API."""
    name: str
    owner: str
    description: Optional[str] = "No description provided."
    language: Optional[str] = "Not specified"
    stars: int = 0
    forks: int = 0
    open_issues: int = 0
    updated_at: Optional[str] = ""
    avatar_url: Optional[str] = ""
    topics: List[str] = []
    readme_preview: Optional[str] = ""
    html_url: str = ""

class RepoSummaryResponse(BaseModel):
    """Response returned by the /summarize API endpoint."""
    repository: RepoDetails
    summary: str

class ErrorResponse(BaseModel):
    """Standardized error output schema."""
    detail: str
