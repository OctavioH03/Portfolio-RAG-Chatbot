from app.services.embedding_service import EmbeddingService
from app.db.repositories.chunk_repository import ChunkRepository
from app.core.logging import get_logger
from app.models.retrieval_models import RetrievalQuery, RetrievalResult
from app.core.config import Settings
from app.services.rerank_service import RerankService
from app.models.chat_models import ChatMessage, ChatRequest
from app.services.prompt_service import PromptService
from openai import OpenAI


class RetrievalService:
    def __init__(self):
        self._embedding_service = EmbeddingService()
        self._rerank_service = RerankService()
        self._chunks_repository = ChunkRepository()
        self.rewriter = OpenAI(api_key=Settings().OPENAI_API_KEY)
        self._rewrite_prompt = PromptService().get_rewrite_prompt()
        self._logger = get_logger(__name__)

    def retrieve(self, request: ChatRequest) -> RetrievalResult:
        # Rewrite the query to improve the retrieval results
        query: RetrievalQuery = self._rewrite_query(request.query, request.history)
        self._logger.info(f"Rewritten query: {query}")

        if not query.needs_retrieval:
            return RetrievalResult(
                query=query.standalone_query,
                needs_retrieval=False,
                chunks=[],
                match_count=0
            )

        query_embedding = self._embedding_service.embed_text(query.standalone_query)

        # Retrieve the chunks from the database
        chunks = self._chunks_repository.get_chunks_by_query(query_embedding, Settings().RETRIEVAL_TOP_K)
        self._logger.info(
            "Retrieved %s chunks for query (top similarity: %s)",
            len(chunks),
            chunks[0].score if chunks else 0
        )
        if not chunks:
            self._logger.warning("No chunks found for query: %s", query.standalone_query)
            return RetrievalResult(
                query=query.standalone_query,
                chunks=[],
                match_count=0
            )

        # Rerank the chunks to improve the retrieval results
        reranked_chunks = self._rerank_service.rerank(query.standalone_query, chunks)
        self._logger.info(
            "Reranked %s chunks for query (top similarity: %s)",
            len(reranked_chunks),
            reranked_chunks[0].score if reranked_chunks else 0
        )
        
        return RetrievalResult(
            query=query.standalone_query,
            chunks=reranked_chunks,
            match_count=len(chunks)
        )
    
    def _rewrite_query(self, query: str, history: list[ChatMessage]) -> RetrievalQuery:
        """Rewrite the query to improve the retrieval results

        Args:
            query(str): The query to rewrite
        Returns:
            RetrievalQuery: The rewritten query and retrieval decision
        """
        query = query.strip()
        fallback = RetrievalQuery(
            needs_retrieval=True,
            standalone_query=query
        )
        
        # rewritten_query = re.sub(r"\b(you|yourself)\b", "Octavio", rewritten_query, flags=re.IGNORECASE)
        # rewritten_query = re.sub(r"\b(your|his)\b", "Octavio's", rewritten_query, flags=re.IGNORECASE)

        # no history -> no need for context rewrite
        if not history:
            return fallback
        
        # context rewrite for better retrieval results
        HISTORY_TURNS = 4
        try:
            result = self._call_rewriter(query, history[-HISTORY_TURNS:])
        except Exception:
            self._logger.warning("query rewrite failed, using fallback", exc_info=True)
            return fallback

        if not result.standalone_query or len(result.standalone_query) > len(query) * 4 + 100:
            return fallback
        
        self._logger.info("rewrite: %r -> %r", query, result.standalone_query)
        return result

    def _call_rewriter(self, query: str, recent: list[ChatMessage]) -> RetrievalQuery:
        MAX_CHARS_PER_TURN = 300
        transcript = "\n".join(
            f"{m.role}: {m.content[:MAX_CHARS_PER_TURN]}" for m in recent
        )

        completion = self.rewriter.chat.completions.parse(
            model=Settings().REWRITE_MODEL,
            temperature=0,
            max_tokens=150,
            timeout=5.0,
            messages=[
                {"role": "system", "content": self._rewrite_prompt},
                {"role": "user", "content": f"Conversation:\n{transcript}\n\nNew question: {query}"},
            ],
            response_format=RetrievalQuery
        )
        parsed = completion.choices[0].message.parsed
        if not parsed:
            return RetrievalQuery(
                needs_retrieval=True,
                standalone_query=""
            )
        return parsed 

# Test the retrieval service
if __name__ == "__main__":
    retrieval_service = RetrievalService()
    result = retrieval_service.retrieve(ChatRequest("What experience do you have with full-stack development?", []))
    print(f"Query: {result.query}")
    print("-"*100)
    for chunk in result.chunks:
        print(chunk.content)
        print(f"Score: {chunk.score}")
        print("-"*100)