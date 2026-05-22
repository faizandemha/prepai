import google.generativeai as genai
import json
import os

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-2.5-flash")

def _call(prompt: str) -> dict:
    response = model.generate_content(prompt, generation_config=genai.types.GenerationConfig(temperature=0.3))
    text = response.text.strip().replace("```json", "").replace("```", "").strip()
    return json.loads(text)

def parse_jd(jd_text: str) -> dict:
    return _call(f"""You are an expert technical recruiter. Analyze this job description and extract structured information. Respond ONLY with valid JSON. No markdown, no backticks, no explanation.

Job Description:
{jd_text}

{{
  "role_title": "inferred job title",
  "seniority_level": "Junior | Mid | Senior | Staff | Principal",
  "company_type": "Startup | Mid-size | Enterprise | FAANG",
  "domain": "Backend | Frontend | Full Stack | Data | ML | DevOps | Mobile",
  "years_experience": "e.g. 3-5 years",
  "extracted_skills": {{
    "languages": ["list"],
    "frameworks": ["list"],
    "infrastructure": ["list"],
    "concepts": ["list"],
    "soft_skills": ["list"]
  }},
  "culture_signals": ["2-3 traits"]
}}""")

def generate_roadmap(parsed: dict) -> dict:
    return _call(f"""You are a senior engineering mentor. Create a 3-week interview prep roadmap for this role. Respond ONLY with valid JSON.

Role: {json.dumps(parsed)}

{{
  "total_weeks": 3,
  "weeks": [
    {{
      "week": 1,
      "theme": "week theme",
      "topics": [
        {{"id": "unique_id", "title": "Topic", "description": "1-2 sentences", "priority": "High | Medium | Low", "estimated_hours": 4, "resources": ["r1","r2"]}}
      ]
    }}
  ]
}}

3 weeks, 3-4 topics each. Week 1=foundations, Week 2=role depth, Week 3=mock prep.""")

def generate_questions(parsed: dict) -> dict:
    return _call(f"""You are a FAANG interviewer. Generate targeted questions. Respond ONLY with valid JSON.

Role: {json.dumps(parsed)}

{{
  "dsa": [{{"id":"d1","question":"text","difficulty":"Easy|Medium|Hard","topic":"area","likelihood":"High|Medium|Low","framework":"approach"}}],
  "system_design": [{{"id":"s1","question":"Design X","difficulty":"Medium|Hard","likelihood":"High|Medium|Low","key_areas":["area"],"framework":"approach"}}],
  "behavioral": [{{"id":"b1","question":"Tell me about...","competency":"type","likelihood":"High|Medium|Low","star_guide":{{"situation":"s","task":"t","action":"a","result":"r"}}}}]
}}

6 DSA, 4 system design, 5 behavioral questions.""")

def generate_techniques(parsed: dict) -> dict:
    return _call(f"""You are an interview coach. Generate prep techniques. Respond ONLY with valid JSON.

Role: {json.dumps(parsed)}

{{
  "star_method": {{"description":"explanation","situation":"s","task":"t","action":"a","result":"r"}},
  "system_design_framework": {{"steps": [{{"step":1,"title":"Clarify","description":"what to ask","time_allocation":"5 min"}}]}},
  "coding_approach": {{"steps": [{{"step":1,"title":"Understand","description":"what to do"}}]}},
  "complexity_cheatsheet": [
    {{"structure":"Array","access":"O(1)","search":"O(n)","insert":"O(n)","delete":"O(n)"}},
    {{"structure":"Hash Map","access":"O(1)","search":"O(1)","insert":"O(1)","delete":"O(1)"}},
    {{"structure":"Binary Search Tree","access":"O(log n)","search":"O(log n)","insert":"O(log n)","delete":"O(log n)"}},
    {{"structure":"Linked List","access":"O(n)","search":"O(n)","insert":"O(1)","delete":"O(1)"}},
    {{"structure":"Stack / Queue","access":"O(n)","search":"O(n)","insert":"O(1)","delete":"O(1)"}}
  ]
}}""")
