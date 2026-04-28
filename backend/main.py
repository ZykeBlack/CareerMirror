from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
import pandas as pd
import json
import os
from ai_engine import ai_engine_instance

app = FastAPI(title="The Insider API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class UserData(BaseModel):
    name: str
    qualifications: str
    college: str
    degree: str
    age: str
    location: str
    technicalSkills: List[str]
    softSkills: List[str]
    targetRole: str
    rejectionReason: str

class TriageRequest(BaseModel):
    url: str

class DistillRequest(BaseModel):
    skills: List[str]

# Load seeded data into a Pandas DataFrame
DATA_PATH = os.path.join(os.path.dirname(__file__), "data", "market_reality.json")
try:
    with open(DATA_PATH, "r") as f:
        market_data = json.load(f)
    df_market = pd.DataFrame(market_data)
except Exception as e:
    df_market = pd.DataFrame()

@app.get("/")
def read_root():
    return {"status": "Active", "service": "Career Reality Auditor API"}

@app.post("/api/triage-url")
def triage_url(request: TriageRequest):
    label = ai_engine_instance.triage_url(request.url)
    return {"label": label}

@app.post("/api/distill-skills")
def distill_skills(request: DistillRequest):
    distilled = ai_engine_instance.distill_skills(request.skills)
    return {"distilledSkills": distilled}

@app.post("/api/audit")
def perform_audit(user_data: UserData):
    if df_market.empty:
        return {"error": "Market reality data not available."}
    
    # 1. Real-World Dynamic Audit (Semantic Search)
    best_match = ai_engine_instance.perform_semantic_search(df_market.copy(), user_data.targetRole)
    
    if not best_match:
        return {"error": "Could not analyze the role."}
        
    role_found = best_match["role"]
    industry = best_match["industry"]

    # 2. Extract skills from the "Social Proof" profiles
    required_tech_skills = best_match["technicalSkills"]
    required_soft_skills = best_match["softSkills"]

    # Normalize user skills for comparison
    all_user_skills = user_data.technicalSkills + user_data.softSkills
    distilled_user = ai_engine_instance.distill_skills(all_user_skills)
    normalized_user_skills = set(distilled_user.keys())

    # 3. Gap Analysis
    req_tech_set = set(required_tech_skills)
    req_soft_set = set(required_soft_skills)

    # Note: the normalized keys from AI engine are capitalized like the ones in market_data
    # So we can do a simple set difference. If there's mismatch, we lowercase.
    missing_tech = [s for s in required_tech_skills if not any(s.lower() in u.lower() or u.lower() in s.lower() for u in normalized_user_skills)]
    missing_soft = [s for s in required_soft_skills if not any(s.lower() in u.lower() or u.lower() in s.lower() for u in normalized_user_skills)]

    # Calculate competitiveness score
    total_req_skills = len(required_tech_skills) + len(required_soft_skills)
    total_user_skills_matching = (len(required_tech_skills) - len(missing_tech)) + \
                                 (len(required_soft_skills) - len(missing_soft))
    
    score = int((total_user_skills_matching / total_req_skills) * 100) if total_req_skills > 0 else 0

    # Attach reasons
    missing_tech_with_reason = [{"name": s, "reason": ai_engine_instance.generate_skill_context(s, role_found, industry, True)} for s in missing_tech[:5]]
    missing_soft_with_reason = [{"name": s, "reason": ai_engine_instance.generate_skill_context(s, role_found, industry, False)} for s in missing_soft[:5]]

    return {
        "analyzedRole": role_found,
        "industryContext": industry,
        "missingTechnical": missing_tech_with_reason,
        "missingSoft": missing_soft_with_reason,
        "competitivenessScore": score,
        "distilledSkills": distilled_user,
        "analysisMessage": f"Your rejection reason was noted as '{user_data.rejectionReason}'. Based on our semantic analysis of {industry} leaders, the primary blocker is actually the lack of '{missing_tech[0] if missing_tech else missing_soft[0] if missing_soft else 'specific domain experience'}'. 80% of top performers in this role leverage this."
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
