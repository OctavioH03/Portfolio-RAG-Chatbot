# Backend - RAG ChatBot

RAG-powered chatbot that lets you ask questions about my experience, projects, and skills to get accurate and grounded answers pulled from a structured knowledge base.

## Architecture  & Tech Stack

- **Backend Framework:** Python 3.12.10 & FastAPI
- **ASGI Server:** Uvicorn
- **API Documentation:** Scalar (`scalar-fastapi`)
- **Validation & Settings:** Pydantic v2 & `pydantic-settings`
- **LLM & Embeddings:** OpenAI (`text-embedding-3-small` + Chat Completions)
- **Chunking & Tokenization:** `langchain-text-splitters` (`MarkdownHeaderTextSplitter`, `RecursiveCharacterTextSplitter`) & `tiktoken`
- **Reranking:** Cohere (`cohere`)
- **Vector Database:** Supabase (PostgreSQL with `pgvector`)

## Project Structure
```text
├── app/
│   └──api
│   └──builders
│   └──core
│   └──db
│   └──ingestion
│   └──models
│   └──prompts
│   └──services
│   └──utils
├── .env
├── requirements.txt
└── README.md
```