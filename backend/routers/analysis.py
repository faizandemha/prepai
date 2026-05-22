from fastapi import APIRouter, HTTPException
from models.schemas import AnalyzeRequest
from services.gemini import parse_jd, generate_roadmap, generate_questions, generate_techniques
from database import save_roadmap

router = APIRouter()

@router.post("/analyze")
async def analyze_jd(request: AnalyzeRequest):
    if len(request.jd_text.strip()) < 100:
        raise HTTPException(status_code=400, detail="JD text too short.")
    try:
        parsed = parse_jd(request.jd_text)
        roadmap = generate_roadmap(parsed)
        questions = generate_questions(parsed)
        techniques = generate_techniques(parsed)
        roadmap_id = await save_roadmap(
            user_id=request.user_id, jd_text=request.jd_text,
            parsed=parsed, roadmap=roadmap, questions=questions, techniques=techniques
        )
        return {"roadmap_id": roadmap_id, "parsed": parsed, "roadmap": roadmap, "questions": questions, "techniques": techniques}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
