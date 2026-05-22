const API = process.env.NEXT_PUBLIC_API_URL;

export async function analyzeJD(jdText: string, userId: string) {
  const res = await fetch(`${API}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jd_text: jdText, user_id: userId }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getRoadmap(id: string) {
  const res = await fetch(`${API}/api/roadmaps/${id}`);
  if (!res.ok) throw new Error("Roadmap not found");
  return res.json();
}

export async function getUserRoadmaps(userId: string) {
  const res = await fetch(`${API}/api/roadmaps?user_id=${userId}`);
  if (!res.ok) throw new Error("Failed to load roadmaps");
  return res.json();
}

export async function updateProgress(
  userId: string, roadmapId: string, topicId: string, completed: boolean
) {
  await fetch(`${API}/api/progress`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId, roadmap_id: roadmapId, topic_id: topicId, completed }),
  });
}

export async function getProgress(userId: string, roadmapId: string) {
  const res = await fetch(`${API}/api/progress?user_id=${userId}&roadmap_id=${roadmapId}`);
  if (!res.ok) return {};
  return res.json();
}
