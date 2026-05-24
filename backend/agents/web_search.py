from services.ollama_service import call_ollama


def web_search_agent(topic: str) -> str:

    prompt = f"""
    You are a web search planning agent.

    Generate:
    1. Five useful web search queries
    2. Recommended source types
    3. Important keywords related to the topic

    Topic:
    {topic}

    Keep the response organized and concise.
    """

    return call_ollama(prompt)