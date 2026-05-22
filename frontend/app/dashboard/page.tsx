"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { analyzeJD } from "../../lib/api";

const STEPS = [
  "Parsing job description",
  "Extracting skills and requirements",
  "Building preparation roadmap",
  "Generating question bank",
  "Creating answer frameworks",
];

const GUEST_ID = "00000000-0000-0000-0000-000000000000";

export default function Dashboard() {
  const router = useRouter();
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);

  async function handleAnalyze() {
    if (jd.trim().length < 80) return alert("Please paste a full job description.");
    setLoading(true);
    try {
      for (let i = 1; i <= 5; i++) {
        setStep(i);
        await new Promise((r) => setTimeout(r, 800));
      }
      const result = await analyzeJD(jd, GUEST_ID);
      localStorage.setItem(`roadmap_${result.roadmap_id}`, JSON.stringify(result));
      router.push(`/results/${result.roadmap_id}`);
    } catch (e: any) {
      alert("Analysis failed: " + e.message);
      setLoading(false);
      setStep(0);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-6 h-14 flex items-center justify-between">
        <span className="font-medium text-purple-600 cursor-pointer" onClick={() => router.push("/")}>PrepAI</span>
        <div className="flex gap-4 text-sm">
          <button onClick={() => router.push("/dashboard")} className="text-gray-900 font-medium">Analyze JD</button>
          <button onClick={() => router.push("/roadmaps")} className="text-gray-500 hover:text-gray-900">My roadmaps</button>
        </div>
      </nav>
      <div className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-medium mb-1">Analyze a job description</h1>
        <p className="text-gray-500 text-sm mb-8">Paste the full JD below. The more detail, the better the roadmap.</p>
        {!loading ? (
          <div className="bg-white border border-gray-100 rounded-xl p-6">
            <label className="block text-sm font-medium mb-2">Job description</label>
            <textarea
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              placeholder="Paste the full job description here..."
              className="w-full min-h-56 border border-gray-200 rounded-lg p-3 text-sm leading-relaxed resize-y focus:outline-none focus:border-purple-600"
            />
            <p className="text-xs text-gray-400 mt-2 mb-4">Works best with JDs that include specific technologies and experience requirements.</p>
            <button
              onClick={handleAnalyze}
              className="w-full bg-purple-600 hover:bg-purple-800 text-white py-3 rounded-lg font-medium transition-colors"
            >
              ✨ Generate my prep roadmap
            </button>
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-10 h-10 border-2 border-gray-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4" />
            <p className="font-medium mb-1">Analyzing your JD...</p>
            <p className="text-sm text-gray-500 mb-6">This takes about 15–20 seconds</p>
            <ul className="text-left max-w-xs mx-auto space-y-3">
              {STEPS.map((s, i) => (
                <li key={s} className={`text-sm flex items-center gap-3 ${i + 1 < step ? "text-green-600" : i + 1 === step ? "text-gray-900" : "text-gray-400"}`}>
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${i + 1 < step ? "bg-green-500" : i + 1 === step ? "bg-purple-600 animate-pulse" : "bg-gray-200"}`} />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </main>
  );
}