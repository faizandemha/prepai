"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm font-medium mb-6">
          AI-powered interview prep
        </div>
        <h1 className="text-4xl font-medium text-gray-900 leading-tight mb-4">
          Interview prep that actually{" "}
          <span className="text-purple-600">knows your role</span>
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed mb-8">
          Paste any job description and get a personalized roadmap, targeted
          questions, and structured answer frameworks.
        </p>
        <button
          onClick={() => router.push("/dashboard")}
          className="bg-purple-600 hover:bg-purple-800 text-white px-8 py-3 rounded-lg font-medium text-base transition-colors"
        >
          Get started →
        </button>
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          {[
            { icon: "🔍", title: "JD analysis", desc: "Skills, seniority, and culture signals extracted automatically" },
            { icon: "🗺️", title: "Roadmap", desc: "Week-by-week prep plan prioritized for your exact role" },
            { icon: "💬", title: "Questions", desc: "DSA, system design, and behavioral ranked by likelihood" },
            { icon: "📈", title: "Progress", desc: "Track readiness as you check off topics" },
          ].map((f) => (
            <div key={f.title} className="bg-white border border-gray-100 rounded-xl p-4">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-medium text-sm text-gray-900 mb-1">{f.title}</div>
              <div className="text-xs text-gray-500 leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}