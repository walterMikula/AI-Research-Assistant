from services.ollama_service import call_ollama


def writer_agent(topic: str, plan: str) -> str:

    prompt = f"""
    You are a research writing agent.

    Write a detailed research brief.

    Topic:
    {topic}

    Research Plan:
    {plan}

    Include:
    - Overview
    - Key Findings
    - Counterarguments
    - Conclusion
    """

    return call_ollama(prompt)