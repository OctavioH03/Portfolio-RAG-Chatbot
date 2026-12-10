<div align="center">

# 🤖 Portfolio RAG Chatbot | Backend

Backend service powering the AI chatbot on my personal portfolio. It uses Retrieval-Augmented Generation (RAG) to answer questions about my education, experience, skills, and projects from a custom knowledge base of Markdown documents.

[![Live API Docs](https://img.shields.io/badge/Live%20API%20Docs-Scalar-6C47FF?style=for-the-badge&logo=fastapi&logoColor=white)](https://my-portfolio-rag-chatbot.fly.dev/scalar)

![Python](https://img.shields.io/badge/Python_3.12-3776AB?style=flat-square&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-412991?style=flat-square&logo=openai&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![Fly.io](https://img.shields.io/badge/Fly.io-24175B?style=flat-square&logo=flydotio&logoColor=white)

</div>

---

## ✨ Features

- 🔎 **Retrieval-Augmented Generation (RAG):** Retrieves relevant information from a custom knowledge base to ground LLM responses in facts.
- 📚 **Custom Knowledge Base:** Structured Markdown documents covering my background, experience, projects, and technical skills.
- 🧭 **Semantic Search:** Generates vector embeddings to retrieve document chunks by semantic similarity to the user's query.
- 💬 **Query Contextualization:** Uses conversation history to rewrite follow-up questions before retrieval.
- 🎯 **Neural Reranking:** Uses Cohere Rerank to refine retrieved results and prioritize the most relevant context.
- ⚡ **Server-Sent Events (SSE):** Streams responses to the frontend so users see answers as they are generated.

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Language** | Python 3.12 |
| **API Framework** | FastAPI |
| **API Documentation** | Scalar |
| **LLM** | OpenAI API |
| **Embeddings** | OpenAI Embeddings |
| **Vector Database** | Supabase (PostgreSQL + pgvector) |
| **Document Processing** | LangChain Text Splitters |
| **Reranking** | Cohere Rerank |
| **Hosting** | Fly.io |

## 🏗️ Architecture

The chatbot runs on two workflows: ingestion and query processing.

### 📥 Document Ingestion

1. 📄 **Document Loading:** Loads custom Markdown documents about my background, experience, and projects.
2. ✂️ **Text Processing:** Splits documents into smaller, overlapping chunks while preserving structure and header hierarchy.
3. 🧮 **Embedding Generation:** Converts document chunks into vector embeddings.
4. 🗄️ **Vector Storage:** Stores embeddings, content, and metadata in Supabase.

### 💬 Query Processing

```mermaid
flowchart LR
    A[User question] --> B[Contextualize query]
    B --> C[Embed query]
    C --> D[Semantic retrieval]
    D --> E[Cohere rerank]
    E --> F[LLM response]
    F --> G[SSE stream]
```

1. 🧠 **Query Contextualization:** Uses conversation history to resolve follow-up references.
2. 🧮 **Embedding Generation:** Converts the contextualized query into a vector embedding.
3. 🔍 **Semantic Retrieval:** Runs a cosine similarity search against stored embeddings to retrieve relevant chunks.
4. 🎯 **Reranking:** Uses Cohere Rerank to prioritize the most relevant results.
5. 🤖 **Response Generation:** Passes retrieved context, conversation history, and the user query to the LLM for a grounded answer.
6. ⚡ **Response Streaming:** Streams the answer to the frontend using SSE.

## 📁 Project Structure

```text
backend/
├── app/
│   ├── api/              # API routes and endpoints
│   ├── core/             # Configuration and application settings
│   ├── db/               # Database connections and repositories
│   ├── models/           # Request, response, and data models
│   ├── services/         # RAG pipeline and business logic
│   └── main.py           # Application entry point
├── tests/                # Automated tests
├── .env.example          # Environment variable template
├── requirements.txt      # Python dependencies
└── README.md
```

## 🚀 Getting Started

### 📋 Prerequisites

- Python 3.12.10+
- OpenAI API key
- Supabase project with pgvector enabled
- Cohere API key

### 📦 Installation

1. Clone the repository and go to the backend directory:

   ```bash
   git clone https://github.com/OctavioH03/My-Portfolio.git
   cd My-Portfolio/backend
   ```

2. Create a virtual environment:

   ```bash
   python -m venv .venv
   ```

3. Activate it:

   **Windows:**

   ```bash
   .venv\Scripts\activate
   ```

   **macOS/Linux:**

   ```bash
   source .venv/bin/activate
   ```

4. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

5. Create a `.env` file in the backend root, using `.env.example` as a reference, and add your API keys and database credentials.

6. Start the development server:

   ```bash
   uvicorn app.main:app --reload
   ```

7. Open the API docs at [http://localhost:8000/scalar](http://localhost:8000/scalar).

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/chat` | Accepts a user question and returns the generated response. |
| `POST` | `/api/chat/stream` | Accepts a user question and streams the response using SSE. |

## 🧪 Testing

Run the test suite from the backend directory:

```bash
pytest
```

## 🔮 Future Improvements

- 📊 Build an automated RAG evaluation framework to measure retrieval and generation quality.
- 🔀 Add hybrid search combining semantic and keyword-based retrieval.
- ⚙️ Optimize retrieval performance, response latency, and API resource usage.

## 👨‍💻 Author

**Octavio Hernandez**

[🌐 Portfolio](https://octavio-hernandez.vercel.app) · [💻 GitHub](https://github.com/OctavioH03)