from typing import TypedDict, List, Dict, Optional, Any
from langchain_mistralai import ChatMistralAI
from langchain_core.messages import SystemMessage, HumanMessage
from langgraph.graph import StateGraph, END
from tavily import TavilyClient
import json
import os
from dotenv import load_dotenv

load_dotenv()

class PlanState(TypedDict):
    hypothesis: str
    qc_signal: str
    qc_references: List[Dict[str, str]]
    protocol: List[Dict[str, Any]]
    materials: List[Dict[str, str]]
    budget: List[Dict[str, Any]]
    timeline: List[Dict[str, str]]
    validation: str

def research_node(state: PlanState) -> PlanState:
    tavily_key = os.getenv("TAVILY_API_KEY", "")
    results = []
    if tavily_key and tavily_key != "your_tavily_api_key_here":
        try:
            tavily = TavilyClient(api_key=tavily_key)
            response = tavily.search(query=state["hypothesis"] + " scientific protocol", max_results=3)
            results = response.get("results", [])
        except Exception as e:
            print(f"Tavily search failed: {e}")
    else:
        print("Tavily API key not found. Skipping search.")

    llm = ChatMistralAI(model="mistral-large-latest", temperature=0.1)
    
    prompt = f"""
    Analyze these search results against the following hypothesis. 
    Hypothesis: {state['hypothesis']}
    Search Results: {json.dumps(results)}
    
    Determine if similar work exists. Return a JSON object exactly matching this format WITHOUT markdown ticks:
    {{
        "signal": "similar work exists" or "exact match found" or "not found",
        "references": [ {{"title": "Document Title", "source": "Source Website", "url": "URL"}} ]
    }}
    """
    
    try:
        res = llm.invoke([HumanMessage(content=prompt)])
        content = res.content
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        elif "```" in content:
            content = content.replace("```", "").strip()
        data = json.loads(content)
        state["qc_signal"] = data.get("signal", "not found")
        state["qc_references"] = data.get("references", [])
    except Exception as e:
        print(f"Research node error: {e}")
        state["qc_signal"] = "similar work exists" if results else "not found"
        state["qc_references"] = [{"title": r.get("title", ""), "source": "Web Search", "url": r.get("url", "")} for r in results]
        
    return state

def generate_plan_node(state: PlanState) -> PlanState:
    llm = ChatMistralAI(model="mistral-large-latest", temperature=0.3)
    prompt = f"""
    You are an expert scientist. Generate an operational experiment plan for the following hypothesis.
    Hypothesis: {state['hypothesis']}
    Literature Context: {state['qc_signal']}
    
    Return a JSON object exactly matching this format WITHOUT markdown ticks:
    {{
        "protocol": [ {{"step": 1, "title": "Step Title", "desc": "Detailed step description"}} ],
        "materials": [ {{"name": "Material Name", "cat": "Catalog No", "supplier": "Supplier"}} ],
        "budget": [ {{"item": "Item Name", "cost": "$...", "isTotal": false/true}} ],
        "timeline": [ {{"phase": "Timeframe", "task": "Task Description"}} ],
        "validation": "Detailed description of validation approach"
    }}
    Make it realistic, operationally detailed, and ensure the last item in the budget has "isTotal": true.
    """
    try:
        res = llm.invoke([SystemMessage(content="You are a JSON-generating expert scientist."), HumanMessage(content=prompt)])
        content = res.content
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        elif "```" in content:
            content = content.replace("```", "").strip()
        data = json.loads(content)
        state["protocol"] = data.get("protocol", [])
        state["materials"] = data.get("materials", [])
        state["budget"] = data.get("budget", [])
        state["timeline"] = data.get("timeline", [])
        state["validation"] = data.get("validation", "Validation details pending.")
    except Exception as e:
        print(f"Generate plan error: {e}")
        
    return state

workflow = StateGraph(PlanState)
workflow.add_node("research", research_node)
workflow.add_node("generate_plan", generate_plan_node)

workflow.set_entry_point("research")
workflow.add_edge("research", "generate_plan")
workflow.add_edge("generate_plan", END)

research_agent = workflow.compile()
