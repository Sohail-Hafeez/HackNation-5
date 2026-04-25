from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from agent import research_agent

app = FastAPI(title="The AI Scientist API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ResearchRequest(BaseModel):
    query: str

@app.post("/api/research")
async def process_research(request: ResearchRequest):
    try:
        # Initialize state with empty arrays/strings for output fields
        initial_state = {
            "hypothesis": request.query,
            "qc_signal": "",
            "qc_references": [],
            "protocol": [],
            "materials": [],
            "budget": [],
            "timeline": [],
            "validation": ""
        }
        
        # Run the agent
        final_state = research_agent.invoke(initial_state)
        
        return {
            "qc": {
                "signal": final_state.get("qc_signal"),
                "references": final_state.get("qc_references")
            },
            "plan": {
                "protocol": final_state.get("protocol"),
                "materials": final_state.get("materials"),
                "budget": final_state.get("budget"),
                "timeline": final_state.get("timeline"),
                "validation": final_state.get("validation")
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
