from fastapi import FastAPI
from pydantic import BaseModel
from app.services.risk_engine import analyze_prompt

app = FastAPI()


# This defines what data our backend expects
class PromptRequest(BaseModel):
    prompt: str


# Home route
@app.get("/")
def home():
    return {
        "message": "Gatekeeper Backend is Running!"
    }


# Analyze Prompt Route
@app.post("/analyze")
def analyze(request: PromptRequest):

    # Send prompt to the Risk Engine
    result = analyze_prompt(request.prompt)

    # Return whatever the Risk Engine decides
    return result