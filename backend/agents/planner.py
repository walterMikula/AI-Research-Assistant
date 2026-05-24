from services.ollama_service import call_ollama


def planner_agent(topic: str) -> str:

    prompt = f"""
    You are a research planning agent.

    Break the following topic into 5 focused research questions.

    Topic:
    {topic}

    Return only a numbered list.
    """

    return call_ollama(prompt)