# PrepAI — Quick Start

## Step 1: Get your free API keys (15 mins total)

### Gemini API (free)
1. Go to https://aistudio.google.com
2. Click "Get API Key" → "Create API key in new project"
3. Copy the key

### Google OAuth (free)
1. Go to https://console.cloud.google.com
2. New Project → APIs & Services → Credentials
3. Create OAuth 2.0 Client ID → Web application
4. Authorized redirect URIs:
   - http://localhost:3000/api/auth/callback/google (local)
   - https://YOUR-APP.vercel.app/api/auth/callback/google (production)
5. Copy Client ID and Client Secret

### Neon Database (free)
1. Go to https://neon.tech → New Project → "prepai"
2. Copy the connection string
3. Open SQL editor → paste and run schema.sql

## Step 2: Set up backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your keys
uvicorn main:app --reload --port 8000
```

## Step 3: Set up frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
# Edit .env.local with your keys
# Generate NEXTAUTH_SECRET: openssl rand -base64 32
npm run dev
```

Open http://localhost:3000

## Step 4: Deploy

**Backend → Render.com**
- New Web Service → connect GitHub repo → select backend/
- Build: `pip install -r requirements.txt`
- Start: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Add env vars from .env

**Frontend → Vercel.com**
- Import GitHub repo → select frontend/
- Add env vars from .env.local (update URLs to production)
