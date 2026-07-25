from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.services.risk_engine import analyze_prompt

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class PromptRequest(BaseModel):
    prompt: str


@app.get("/")
def home():
    return {"message": "Gatekeeper Backend is Running!"}


@app.post("/analyze")
def analyze(request: PromptRequest):
    result = analyze_prompt(request.prompt)
    return result