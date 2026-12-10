from app.core.logging import setup_logging
from fastapi import FastAPI, status
from scalar_fastapi import add_scalar_reference
from app.api.routes.chat import router as chat_router
from fastapi.middleware.cors import CORSMiddleware

setup_logging()

PREFIX = "/api"

app = FastAPI(
    title="Eight",
    description="Eight is Octavio's AI assistant on his portfolio website which answers users questions about Octavio's background, projects, and experience.",
    version="1.0.0",
)
add_scalar_reference(app)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://octavio-hernandez.vercel.app"],     # Change for Local testing
    allow_credentials=False,    # Change to True if need cookies or auth credentials
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

app.include_router(chat_router, prefix=f"{PREFIX}/chat")

@app.get("/health", status_code=status.HTTP_200_OK)
async def health() -> dict[str, str]:
    return {"status": "healthy"}
