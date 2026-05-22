import asyncpg
import os
import json
import uuid
from dotenv import load_dotenv

load_dotenv()

async def get_connection():
    return await asyncpg.connect(os.getenv("DATABASE_URL"))

async def save_roadmap(user_id, jd_text, parsed, roadmap, questions, techniques):
    conn = await get_connection()
    roadmap_id = str(uuid.uuid4())
    try:
        await conn.execute("""
            INSERT INTO roadmaps
            (id, user_id, jd_text, role_title, company_type, seniority_level,
             extracted_skills, roadmap_data, questions_data, techniques_data)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        """,
            roadmap_id, user_id, jd_text,
            parsed.get("role_title"),
            parsed.get("company_type"),
            parsed.get("seniority_level"),
            json.dumps(parsed.get("extracted_skills", {})),
            json.dumps(roadmap),
            json.dumps(questions),
            json.dumps(techniques)
        )
        return roadmap_id
    finally:
        await conn.close()

async def get_user_roadmaps(user_id: str):
    conn = await get_connection()
    try:
        rows = await conn.fetch("""
            SELECT id, role_title, company_type, seniority_level, created_at
            FROM roadmaps WHERE user_id = $1
            ORDER BY created_at DESC
        """, user_id)
        return [dict(r) for r in rows]
    finally:
        await conn.close()

async def get_roadmap_by_id(roadmap_id: str):
    conn = await get_connection()
    try:
        row = await conn.fetchrow("SELECT * FROM roadmaps WHERE id = $1", roadmap_id)
        if not row:
            return None
        data = dict(row)
        for field in ['extracted_skills', 'roadmap_data', 'questions_data', 'techniques_data']:
            if data.get(field):
                data[field] = json.loads(data[field])
        return data
    finally:
        await conn.close()

async def upsert_progress(user_id: str, roadmap_id: str, topic_id: str, completed: bool):
    conn = await get_connection()
    try:
        await conn.execute("""
            INSERT INTO progress (user_id, roadmap_id, topic_id, completed, updated_at)
            VALUES ($1, $2, $3, $4, NOW())
            ON CONFLICT (user_id, roadmap_id, topic_id)
            DO UPDATE SET completed = $4, updated_at = NOW()
        """, user_id, roadmap_id, topic_id, completed)
    finally:
        await conn.close()

async def get_progress(user_id: str, roadmap_id: str):
    conn = await get_connection()
    try:
        rows = await conn.fetch("""
            SELECT topic_id, completed FROM progress
            WHERE user_id = $1 AND roadmap_id = $2
        """, user_id, roadmap_id)
        return {r["topic_id"]: r["completed"] for r in rows}
    finally:
        await conn.close()
