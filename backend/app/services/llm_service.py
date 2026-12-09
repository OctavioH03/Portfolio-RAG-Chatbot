from typing import AsyncIterator
from app.core.logging import get_logger
from app.core.config import Settings
from openai import AsyncOpenAI

# Example response from OpenAI responses.create
# https://developers.openai.com/api/reference/python/resources/responses/methods/create

class LLMService:
    def __init__(self):
        self._logger = get_logger(__name__)
        self._llm_client = AsyncOpenAI(api_key=Settings().OPENAI_API_KEY)
        self._chat_model = Settings().CHAT_MODEL
    
    async def generate(self, instructions: str, input: str) -> str:
        try:
            response = await self._llm_client.responses.create(
                model=self._chat_model,
                instructions=instructions,
                input=input
            )
            return response.output_text
        except Exception as e:
            self._logger.error(f"Error generating response: {e}")
            raise
    
    async def generate_stream(self, instructions: str, input: str) -> AsyncIterator[str]:
        try:
            stream = await self._llm_client.responses.create(
                model=self._chat_model,
                instructions=instructions,
                input=input,
                # temperature=Settings().TEMPERATURE,
                stream=True
            )

            async for event in stream:
                # print(event)
                if event.type == "response.output_text.delta":
                    yield event.delta
                elif event.type == "error":
                    raise RuntimeError(event.message)
            
        except Exception as e:
            self._logger.error(f"Error generating response: {e}")
            raise