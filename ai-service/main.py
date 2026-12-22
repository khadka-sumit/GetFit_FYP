import os
from pathlib import Path

import uvicorn
from dotenv import load_dotenv
from fastapi import FastAPI

load_dotenv(Path(__file__).with_name(".env"))

app = FastAPI(title="GetFit AI Service")


@app.get("/health")
def health():
    return {"status": "ok", "service": "getfit-ai"}


if __name__ == "__main__":
    uvicorn.run(
        app,
        host=os.getenv("AI_HOST", "127.0.0.1"),
        port=int(os.getenv("AI_PORT", "8000")),
    )
