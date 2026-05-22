"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const GUEST_ID = "00000000-0000-0000-0000-000000000000";

export default function Roadmaps() {
  const router = useRouter();
  const [roadmaps, setRoadmaps] = useState<any[]>([]);

  useEffect(() => {
    const keys = Object.keys(localStorage).filter(k => k.startsWith("roadmap_"));
    const loaded = keys.map(k => JSON.parse(localStorage.getItem(k)!)).filter(Boolean);
    setRoadmaps(loaded.reverse());
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-6 h-14 flex items-center justify-between">
        <span className="font-medium text-purple-600 cursor-pointer" onClick={() => router.push("/")}>PrepAI</span>
        <div className="flex gap-4 text-sm">
          <button onClick={() => router.push("/dashboard")} className="text-gray-500 hover:text-gray-900">Analyze JD</button>
          <button onClick={() => router.push("/roadmaps")} className="text-gray-900 font-medium">My roadmaps</button>
        </div>
      </nav>
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-medium mb-1">My roadmaps</h1>
            <p className="text-sm text-gray-500">All your past JD analyses.</p>
          </div>
          <button onClick={() => router.push("/dashboard")} className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-800">+ New analysis</button>
        </div>
        {roadmaps.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <div className="text-4xl mb-3">📋</div>
            <p className="text-sm">No roadmaps yet. Analyze a job description to get started.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {roadmaps.map((r) => (
              <div key={r.roadmap_id} onClick={() => router.push(`/results/${r.roadmap_id}`)}
                className="bg-white border border-gray-100 rounded-xl p-5 cursor-pointer hover:border-gray-300 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium mb-1">{r.parsed?.role_title || "Software Engineer"}</div>
                    <div className="flex gap-3 text-xs text-gray-500">
                      <span>{r.parsed?.company_type}</span>
                      <span>{r.parsed?.seniority_level}</span>
                    </div>
                  </div>
                  <span className="text-gray-400 text-sm">→</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}