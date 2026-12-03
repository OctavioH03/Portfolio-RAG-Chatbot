from typing import AsyncIterator
from fastapi import APIRouter, HTTPException, Depends, status
from fastapi.responses import StreamingResponse
from app.models.chat_models import ChatRequest, ChatResponse, ChatStreamEvent
from app.services.chat_service import ChatService

router = APIRouter()

def get_chat_service() -> ChatService:
    return ChatService()

@router.post("/", response_model=ChatResponse, status_code=status.HTTP_200_OK)
async def chat_endpoint(request: ChatRequest, chat_service: ChatService = Depends(get_chat_service)) -> ChatResponse:
    """Answer a question from the user using the AI Chat Service"""
    try: 
        response = await chat_service.chat(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))

@router.post("/stream", response_model=None, status_code=status.HTTP_200_OK)
async def chat_stream_endpoint(request: ChatRequest, chat_service: ChatService = Depends(get_chat_service)) -> StreamingResponse:
    async def server_sent_events() -> AsyncIterator[str]:
        async for event in chat_service.chat_stream(request):
            # Validate/serialize against your updated Pydantic model
            yield f"data: {event.model_dump_json()}\n\n"
        
    return StreamingResponse(
        server_sent_events(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )