def analyze_prompt(prompt: str):

    prompt = prompt.lower()

    blocked_keywords = [
        "password",
        "api key",
        "secret",
        "credential",
        "token"
    ]

    for keyword in blocked_keywords:
        if keyword in prompt:
            return {
                "risk_score": 95,
                "decision": "BLOCK",
                "reason": f"Detected sensitive keyword: {keyword}"
            }

    return {
        "risk_score": 5,
        "decision": "ALLOW",
        "reason": "No risky keywords detected."
    }