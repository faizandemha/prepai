from fastapi import APIRouter, HTTPException
from database import get_user_roadmaps, get_roadmap_by_id

router = APIRouter()

@router.get("/roadmaps")
async def list_roadmaps(user_id: str):
    return await get_user_roadmaps(user_id)

@router.get("/roadmaps/{roadmap_id}")
async def get_roadmap(roadmap_id: str):
    data = await get_roadmap_by_id(roadmap_id)
    if not data:
        raise HTTPException(status_code=404, detail="Roadmap not found")
    return data
