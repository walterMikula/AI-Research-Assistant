from services.ollama_service import call_ollama


def citation_agent(draft: str) -> str:

    prompt = f"""
    You are a citation review agent.

    Review the following draft and identify:
    1. Claims that need citations
    2. Unsupported statements
    3. Places where evidence or sources should be added
    4. Do not write long explanations

    Draft:
    {draft}

    Return your response as bullet points.
    """

    return call_ollama(prompt)