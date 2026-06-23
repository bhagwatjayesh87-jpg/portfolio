"""Pydantic schemas for request/response validation."""

from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional, List, Any


class ContactCreate(BaseModel):
    """Schema for creating a contact message."""
    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., max_length=255)
    subject: str = Field(..., min_length=2, max_length=255)
    message: str = Field(..., min_length=10)


class ContactResponse(BaseModel):
    """Schema for contact message response."""
    id: int
    name: str
    email: str
    subject: str
    message: str
    created_at: datetime

    class Config:
        from_attributes = True


class MessageResponse(BaseModel):
    """Generic message response."""
    success: bool
    message: str


class GitHubUser(BaseModel):
    """GitHub user profile data."""
    login: str
    name: Optional[str] = None
    avatar_url: str
    bio: Optional[str] = None
    public_repos: int
    followers: int
    following: int
    html_url: str


class GitHubRepo(BaseModel):
    """GitHub repository data."""
    name: str
    description: Optional[str] = None
    html_url: str
    homepage: Optional[str] = None
    stargazers_count: int
    forks_count: int
    language: Optional[str] = None
    topics: List[str] = []
    updated_at: str


class GitHubStats(BaseModel):
    """Aggregated GitHub statistics."""
    user: GitHubUser
    top_repos: List[GitHubRepo]
    total_stars: int
    total_forks: int
    languages: dict
