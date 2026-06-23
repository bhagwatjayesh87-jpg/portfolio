"""
FastAPI Backend for Jayesh Nitin Bhagwat's Portfolio
Handles contact form submissions and GitHub API integration.
"""

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import httpx
from typing import List

from database import engine, get_db, Base
from models import ContactMessage
from schemas import (
    ContactCreate,
    ContactResponse,
    MessageResponse,
    GitHubStats,
    GitHubUser,
    GitHubRepo,
)

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Jayesh Bhagwat Portfolio API",
    description="Backend API for personal portfolio website",
    version="1.0.0",
)

# CORS middleware for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

GITHUB_USERNAME = "bhagwatjayesh87-jpg"
GITHUB_API_BASE = "https://api.github.com"


@app.get("/", response_model=MessageResponse)
async def root():
    """Health check endpoint."""
    return MessageResponse(success=True, message="Portfolio API is running")


@app.post("/api/contact", response_model=MessageResponse, status_code=status.HTTP_201_CREATED)
async def submit_contact(contact: ContactCreate, db: Session = Depends(get_db)):
    """Submit a contact form message."""
    try:
        db_message = ContactMessage(
            name=contact.name,
            email=contact.email,
            subject=contact.subject,
            message=contact.message,
        )
        db.add(db_message)
        db.commit()
        db.refresh(db_message)
        return MessageResponse(
            success=True,
            message="Thank you! Your message has been received. I'll get back to you soon."
        )
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to save message: {str(e)}"
        )


@app.get("/api/contact/messages", response_model=List[ContactResponse])
async def get_messages(db: Session = Depends(get_db)):
    """Retrieve all contact messages (admin endpoint)."""
    messages = db.query(ContactMessage).order_by(ContactMessage.created_at.desc()).all()
    return messages


@app.get("/api/github/stats")
async def get_github_stats():
    """Fetch GitHub profile stats and top repositories."""
    async with httpx.AsyncClient() as client:
        try:
            # Fetch user profile
            user_response = await client.get(
                f"{GITHUB_API_BASE}/users/{GITHUB_USERNAME}",
                headers={"Accept": "application/vnd.github.v3+json"},
                timeout=10.0
            )

            if user_response.status_code != 200:
                raise HTTPException(
                    status_code=502,
                    detail="Failed to fetch GitHub profile"
                )

            user_data = user_response.json()

            # Fetch repositories
            repos_response = await client.get(
                f"{GITHUB_API_BASE}/users/{GITHUB_USERNAME}/repos",
                params={"sort": "updated", "per_page": 30},
                headers={"Accept": "application/vnd.github.v3+json"},
                timeout=10.0
            )

            repos_data = repos_response.json() if repos_response.status_code == 200 else []

            # Calculate stats
            total_stars = sum(repo.get("stargazers_count", 0) for repo in repos_data)
            total_forks = sum(repo.get("forks_count", 0) for repo in repos_data)

            # Count languages
            languages = {}
            for repo in repos_data:
                lang = repo.get("language")
                if lang:
                    languages[lang] = languages.get(lang, 0) + 1

            # Top repos (by stars, then by recent update)
            top_repos = sorted(
                repos_data,
                key=lambda r: (r.get("stargazers_count", 0), r.get("updated_at", "")),
                reverse=True
            )[:6]

            return {
                "user": {
                    "login": user_data.get("login", ""),
                    "name": user_data.get("name", ""),
                    "avatar_url": user_data.get("avatar_url", ""),
                    "bio": user_data.get("bio", ""),
                    "public_repos": user_data.get("public_repos", 0),
                    "followers": user_data.get("followers", 0),
                    "following": user_data.get("following", 0),
                    "html_url": user_data.get("html_url", ""),
                },
                "top_repos": [
                    {
                        "name": repo.get("name", ""),
                        "description": repo.get("description", ""),
                        "html_url": repo.get("html_url", ""),
                        "homepage": repo.get("homepage", ""),
                        "stargazers_count": repo.get("stargazers_count", 0),
                        "forks_count": repo.get("forks_count", 0),
                        "language": repo.get("language", ""),
                        "topics": repo.get("topics", []),
                        "updated_at": repo.get("updated_at", ""),
                    }
                    for repo in top_repos
                ],
                "total_stars": total_stars,
                "total_forks": total_forks,
                "languages": languages,
            }

        except httpx.RequestError:
            raise HTTPException(
                status_code=502,
                detail="Could not connect to GitHub API"
            )


@app.get("/api/github/events")
async def get_github_events():
    """Fetch recent GitHub activity/events."""
    async with httpx.AsyncClient() as client:
        try:
            response = await client.get(
                f"{GITHUB_API_BASE}/users/{GITHUB_USERNAME}/events/public",
                params={"per_page": 20},
                headers={"Accept": "application/vnd.github.v3+json"},
                timeout=10.0
            )

            if response.status_code != 200:
                return {"events": []}

            events = response.json()

            simplified_events = []
            for event in events[:15]:
                simplified_events.append({
                    "type": event.get("type", ""),
                    "repo": event.get("repo", {}).get("name", ""),
                    "created_at": event.get("created_at", ""),
                })

            return {"events": simplified_events}

        except httpx.RequestError:
            return {"events": []}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
