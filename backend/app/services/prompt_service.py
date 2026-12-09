from app.core.logging import get_logger
from app.prompts.prompts import RewritePrompt, SystemPrompt, RefusalPrompt
from app.models.retrieval_models import RetrievalChunk
from app.models.chat_models import ChatRequest

class PromptService:
    def __init__(self):
        self._logger = get_logger(__name__)
        self._system_prompt = SystemPrompt()
        self._refusal_prompt = RefusalPrompt()
        self._rewrite_prompt = RewritePrompt()
    
    def get_system_instructions(self) -> str:
        """ Get the system instructions for the chat model
        
        Returns:
            str: The system instructions
        """
        return f"{self._system_prompt}"
    
    def get_refusal_prompt(self) -> str:
        """ Get the refusal prompt for the chat model
        
        Returns:
            str: The refusal prompt
        """
        return f"{self._refusal_prompt}"
    
    def get_rewrite_prompt(self) -> str:
        """ Get the prompt for rewriting the user's query for better retreival

        Returns:
            str: The rewrite prompt
        """
        return f"{self._rewrite_prompt}"
    
    def build_input(self, request: ChatRequest, chunks: list[RetrievalChunk]) -> str:
        """ Build the user input for the chat model
        
        Args:
            query(str): The query to build the user input for
            chunks(list[RetrievalChunk]): The context chunks to build the user input for
        Returns:
            str: The user input
        """
        context = self._build_context(chunks)
        return f"Conversation:\n{request.history}\n\nUser: {request.query}\n\nContext: {context}"


    def _build_context(self, chunks: list[RetrievalChunk]) -> str:
        """ Build the context based on the chunksfor the chat model
        
        Args:
            chunks(list[RetrievalChunk]): The context chunks to build the context for
        Returns:
            str: The context
        """
        context = ""
        for index, chunk in enumerate(chunks):
            document = chunk.document_id
            headers = ">".join(chunk.header_path)
            context += f"[Source {index+1}] {document} > {headers}\n{chunk.content}\n\n"
        return context