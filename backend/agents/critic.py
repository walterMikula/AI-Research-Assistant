from services.ollama_service import call_ollama


def critic_agent(topic: str, draft: str) -> str:

    prompt = f"""
    You are a critical review agent.

    Review this research report and identify:
    - weak arguments
    - unsupported claims
    - missing perspectives
    - potential bias

    Topic:
    {topic}

    Draft:
    {draft}
    """

    return call_ollama(prompt)