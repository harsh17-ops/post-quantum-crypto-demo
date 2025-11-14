from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# Enable CORS - Allow all origins for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define request/response models
class ComparisonRequest(BaseModel):
    iterations: int = 1000

class AlgorithmResult(BaseModel):
    method: str
    keygen_ms: float
    encaps_ms: float
    decaps_ms: float
    public_key_size: int
    ciphertext_size: int
    secret_size: int

class ComparisonResponse(BaseModel):
    results: list[AlgorithmResult]

# API endpoints
@app.post("/api/compare")
async def compare_algorithms(request: ComparisonRequest):
    """Compare post-quantum crypto algorithms"""
    import time
    from datetime import datetime
    
    results = []
    
    # Example: X25519 (classical ECDH)
    results.append(AlgorithmResult(
        method="X25519",
        keygen_ms=0.12,
        encaps_ms=0.06,
        decaps_ms=0.06,
        public_key_size=32,
        ciphertext_size=0,
        secret_size=32
    ))
    
    # Example: Kyber512 (post-quantum KEM)
    results.append(AlgorithmResult(
        method="Kyber512",
        keygen_ms=0.8,
        encaps_ms=0.7,
        decaps_ms=0.7,
        public_key_size=736,
        ciphertext_size=768,
        secret_size=32
    ))
    
    # Example: Kyber768 (post-quantum KEM)
    results.append(AlgorithmResult(
        method="Kyber768",
        keygen_ms=1.2,
        encaps_ms=1.0,
        decaps_ms=1.1,
        public_key_size=1088,
        ciphertext_size=1152,
        secret_size=32
    ))
    
    return ComparisonResponse(
        results=results
    )

@app.get("/api/compare")
async def compare_algorithms_get():
    """Compare post-quantum crypto algorithms (GET version with default iterations)"""
    print("GET /api/compare called")
    # Use default iterations for GET request
    default_request = ComparisonRequest(iterations=1000)
    result = await compare_algorithms(default_request)
    print(f"Returning result: {result}")
    return result

@app.get("/api/status")
async def status():
    """Backend status check endpoint"""
    return {"status": "ok", "backend": "FastAPI PQC Backend"}

@app.get("/health")
async def health():
    """Health check endpoint"""
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)