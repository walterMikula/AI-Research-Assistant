\# AI research Assistant



Goal is to have multiple agents that work together to build a report on a give topic.

This is built using FastAPI and Ollama.



\## Features:

* LLM interface with Ollama
* Multiple agent research workflow
* A "planner" agent for researching questions
* A "Writer" agent for generating a draft
* A "Critic" agent for rooting out bias, weak claims, and misinformation
* Structured JSON responses



\## Tech

* Python
* FastAPI
* Ollama
* Llama 3.1 8B
* Pydantic



\## Architecture



User gives a topic

\-> Planner Agent

\-> Writer Agent

\-> Web Search Agent

\-> Critic Agent

\-> Citation Agent

\-> Structured Output



\## Project Structure

ai-ResearchProject/

├── backend/

│   ├── agents/

│   │   ├── planner.py

|   |   ├── writer.py

│   │   ├── web\_search.py

│   │   ├── citation.py

│   │   └── critic.py

│   ├── services/

│   │   └── ollama\_service.py

│   └── main.py

├── frontend/

└── README.md



\## How to Run

1. Start Ollama
* Command: ollama run llama3.1:8b
2. Activate the virtual environment
* Command: cd backend
* Command: .venv\\Scripts\\Activate.ps1
3. Start the FastAPI server
* Command: python -m uvicorn main:app --reload

4\. Open frontend in another terminal

5\. Run npm run dev

6\. Open http://localhost:5173/



\## More to Work on

* saved research history

