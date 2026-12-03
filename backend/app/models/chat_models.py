from app.models.retrieval_models import RetrievalChunk
from pydantic import BaseModel, Field
from typing import Literal

class ChatMessage(BaseModel):
    role: Literal["user", "assistant", "system"]
    content: str

class ChatRequest(BaseModel):
    query: str
    history: list[ChatMessage]

class ChatResponse(BaseModel):
    # request: ChatRequest
    response: str
    sources: list[RetrievalChunk]


class ChatStreamEvent(BaseModel):
    type: Literal["delta", "done", "error"]
    content: str = ""
    sources: list[list[str]] = Field(default_factory=list)