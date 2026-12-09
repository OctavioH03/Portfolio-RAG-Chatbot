from email.charset import QP
from typing import AsyncIterator
from app.models.chat_models import ChatRequest, ChatResponse, ChatStreamEvent
from app.services.retrieval_service import RetrievalService
from app.core.logging import get_logger
from app.services.prompt_service import PromptService
from app.services.llm_service import LLMService
import asyncio
from fastapi.responses import StreamingResponse

class ChatService:
    def __init__(self): 
        self._logger = get_logger(__name__)
        self._retrieval_service = RetrievalService()
        self._prompt_service = PromptService()
        self._llm_service = LLMService()
        self.instructions = self._prompt_service.get_system_instructions()
        self.refusal = self._prompt_service.get_refusal_prompt()

    async def chat(self, request: ChatRequest) -> ChatResponse:
        retrieval_result = self._retrieval_service.retrieve(request)

        # Refusal handling
        if not retrieval_result.chunks and retrieval_result.needs_retrieval:
            return ChatResponse(
                # request=request,
                response=self.refusal,
                sources=[]
            )

        user_input = self._prompt_service.build_input(request, retrieval_result.chunks)

        response_text = await self._llm_service.generate(self.instructions, user_input)
        response = ChatResponse(
            # request=request,
            response=response_text,
            sources=retrieval_result.chunks,
        )
        return response

    async def chat_stream(self, request: ChatRequest) -> AsyncIterator:
        retrieval_result = self._retrieval_service.retrieve(request)
        
        # Return response as Server-Sent Events (SSE)
        # async def event_generator() -> AsyncIterator[str]:
        if not retrieval_result.chunks and retrieval_result.needs_retrieval:
            refusal = self.refusal
            yield ChatStreamEvent(type='delta', content=refusal)
            yield ChatStreamEvent(type='done', sources=[] )
            return

        user_input = self._prompt_service.build_input(request, retrieval_result.chunks)

        async for delta in self._llm_service.generate_stream(self.instructions, user_input):
            yield ChatStreamEvent(type='delta', content=delta)

        sources = [chunk.header_path for chunk in retrieval_result.chunks]
        yield ChatStreamEvent(type='done', sources=sources)


async def _main() -> None: 
    chat_service = ChatService()
    request = ChatRequest(
        query="What is Octavio's full-stack development experience?",
        history=[],
    )

    async for chunk in chat_service.chat_stream(request):
        print(chunk, end="", flush=True)
    print()


if __name__ == "__main__":
    asyncio.run(_main())

# if __name__ == "__main__":
    # chat_service = ChatService()
    # request = ChatRequest(query="What is Octavio's full-stack development experience?", history=[])
    # response = chat_service.chat(request)
    # print(response)