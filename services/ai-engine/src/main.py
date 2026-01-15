from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from routes import classification, embeddings, generation, ocr

app = FastAPI(
    title="AI Engine",
    description="AI/ML сервис для работы с LLM, embeddings, OCR и классификацией",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(classification.router, prefix="/api/classification", tags=["classification"])
app.include_router(embeddings.router, prefix="/api/embeddings", tags=["embeddings"])
app.include_router(generation.router, prefix="/api/generation", tags=["generation"])
app.include_router(ocr.router, prefix="/api/ocr", tags=["ocr"])

@app.get("/")
async def root():
    return {
        "service": "AI Engine",
        "version": "1.0.0",
        "status": "running"
    }

@app.get("/health")
async def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
