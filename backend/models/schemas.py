from pydantic import BaseModel

class AnalyzeRequest(BaseModel):
    jd_text: str
    user_id: str

class ProgressUpdate(BaseModel):
    user_id: str
    roadmap_id: str
    topic_id: str
    completed: bool
