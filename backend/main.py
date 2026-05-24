from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware

from agents.planner import planner_agent
from agents.writer import writer_agent
from agents.critic import critic_agent
from agents.web_search import web_search_agent
from agents.citation import citation_agent

app = FastAPI(title="AI Research Assistant")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ResearchRequest(BaseModel):
    topic: str


@app.get("/")
def root():
    return {
        "message": "ResearchFlow AI backend is running"
    }


@app.post("/research")
def research(request: ResearchRequest):
    topic = request.topic

    # Planner
    plan = planner_agent(topic)

    # Web search
    web_search = web_search_agent(topic)

    # Writer
    draft = writer_agent(topic, plan)

    # Citations
    citation = citation_agent(draft)

    # Critic
    critique = critic_agent(topic, draft)

    formatted_response = {
        "topic": topic,
        "agents": {
            "planner_agent": {
                "role": "Breaks the topic into focused research questions",
                "output": plan
            },
            "writer_agent": {
                "role": "Creates the first research brief",
                "output": draft
            },
            "critic_agent": {
                "role": "Reviews the draft for weaknesses, bias, and missing perspectives",
                "output": critique
            },
            "web_search_agent": {
            "role": "Generates web search strategies",
            "output": web_search
            },
            "citation_agent": {
            "role": "Checks where citations are needed",
            "output": citation
            }
        }
    }

    return JSONResponse(content=formatted_response)