from fastapi import APIRouter
from models.schemas import ProgressUpdate
from database import upsert_progress, get_progress

router = APIRouter()

@router.post("/progress")
async def update_progress(req: ProgressUpdate):
    await upsert_progress(req.user_id, req.roadmap_id, req.topic_id, req.completed)
    return {"status": "ok"}

@router.get("/progress")
async def fetch_progress(user_id: str, roadmap_id: str):
    return await get_progress(user_id, roadmap_id)
