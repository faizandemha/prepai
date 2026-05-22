"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

const GUEST_ID = "00000000-0000-0000-0000-000000000000";

export default function Results() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [data, setData] = useState<any>(null);
  const [tab, setTab] = useState("overview");
  const [qTab, setQTab] = useState("dsa");
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [openQ, setOpenQ] = useState<string | null>(null);

  useEffect(() => {
    const local = localStorage.getItem("roadmap_" + id);
    if (local) setData(JSON.parse(local));
  }, [id]);

  function toggle(topicId: string) {
    const next = new Set(completed);
    if (next.has(topicId)) next.delete(topicId);
    else next.add(topicId);
    setCompleted(next);
  }

  if (!data) return (
    <div className="min-h-screen flex items-center justify-center text-gray-500">
      Loading...
    </div>
  );

  const { parsed, roadmap, questions, techniques } = data;
  const allTopics = roadmap?.weeks?.flatMap((w: any) => w.topics) || [];
  const pct = allTopics.length ? Math.round((completed.size / allTopics.length) * 100) : 0;
  const circ = 163.4;
  const offset = circ - (pct / 100) * circ;

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-100 px-6 h-14 flex items-center justify-between">
        <span className="font-medium text-purple-600 cursor-pointer" onClick={() => router.push("/")}>PrepAI</span>
        <div className="flex gap-4 text-sm">
          <button onClick={() => router.push("/dashboard")} className="text-gray-500 hover:text-gray-900">Analyze JD</button>
          <button onClick={() => router.push("/roadmaps")} className="text-gray-500 hover:text-gray-900">My roadmaps</button>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
          <div>
            <h1 className="text-xl font-medium mb-2">{parsed?.role_title || "Software Engineer"}</h1>
            <div className="flex gap-2 flex-wrap">
              {[["seniority_level","bg-purple-50 text-purple-800"],["domain","bg-blue-50 text-blue-800"],["company_type","bg-teal-50 text-teal-800"],["years_experience","bg-gray-100 text-gray-700"]]
                .filter(([k]) => parsed?.[k])
                .map(([k, cls]) => (
                  <span key={k} className={`text-xs px-2 py-1 rounded-md font-medium ${cls}`}>{parsed[k]}</span>
                ))}
            </div>
          </div>
          <div className="text-center">
            <svg className="-rotate-90" width="64" height="64" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="26" fill="none" stroke="#e5e7eb" strokeWidth="5"/>
              <circle cx="32" cy="32" r="26" fill="none" stroke="#7C3AED" strokeWidth="5"
                strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
                style={{transition:"stroke-dashoffset 0.4s ease"}}/>
            </svg>
            <p className="text-xs text-gray-500 mt-1">{pct}% ready</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-6">
          {["overview","roadmap","questions","techniques"].map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors capitalize ${tab===t?"bg-white text-gray-900 shadow-sm":"text-gray-500 hover:text-gray-700"}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Overview */}
        {tab==="overview" && (
          <div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {[
                ["Skills detected", Object.values(parsed?.extracted_skills||{}).flat().length],
                ["Prep weeks", roadmap?.total_weeks||3],
                ["Total topics", allTopics.length],
                ["Questions", (questions?.dsa?.length||0)+(questions?.system_design?.length||0)+(questions?.behavioral?.length||0)]
              ].map(([l,v]) => (
                <div key={l as string} className="bg-gray-100 rounded-lg p-4">
                  <div className="text-xs text-gray-500 mb-1">{l}</div>
                  <div className="text-xl font-medium">{v}</div>
                </div>
              ))}
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-5">
              <h3 className="font-medium mb-4 text-sm">Extracted skills</h3>
              {Object.entries(parsed?.extracted_skills||{}).filter(([,v]:any)=>v?.length).map(([k,v]:any) => (
                <div key={k} className="mb-4">
                  <div className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-2">{k.replace(/_/g," ")}</div>
                  <div className="flex flex-wrap gap-2">
                    {v.map((s:string) => <span key={s} className="text-xs bg-purple-50 text-purple-800 px-2 py-1 rounded-md font-medium">{s}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Roadmap */}
        {tab==="roadmap" && (
          <div>
            {roadmap?.weeks?.map((week:any) => (
              <div key={week.week} className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-purple-50 text-purple-700 flex items-center justify-center text-sm font-medium">W{week.week}</div>
                  <div>
                    <div className="font-medium text-sm">{week.theme}</div>
                    <div className="text-xs text-gray-500">Week {week.week} of {roadmap.total_weeks}</div>
                  </div>
                </div>
                {week.topics?.map((topic:any) => (
                  <div key={topic.id} className={`bg-white border border-gray-100 rounded-lg p-3 mb-2 flex gap-3 ${completed.has(topic.id)?"opacity-60":""}`}>
                    <button onClick={() => toggle(topic.id)}
                      className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 border transition-colors ${completed.has(topic.id)?"bg-purple-600 border-purple-600":"border-gray-300 hover:border-purple-600"}`}>
                      {completed.has(topic.id) && <span className="text-white text-xs">✓</span>}
                    </button>
                    <div className="flex-1">
                      <div className="text-sm font-medium mb-0.5">{topic.title}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{topic.description}</div>
                      <div className="flex gap-3 mt-2">
                        <span className={`text-xs font-medium ${topic.priority==="High"?"text-red-600":topic.priority==="Medium"?"text-amber-600":"text-green-600"}`}>{topic.priority} priority</span>
                        <span className="text-xs text-gray-400">~{topic.estimated_hours}h</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Questions */}
        {tab==="questions" && (
          <div>
            <div className="flex gap-2 mb-5">
              {["dsa","system_design","behavioral"].map((t) => (
                <button key={t} onClick={() => setQTab(t)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md border transition-colors ${qTab===t?"bg-purple-50 text-purple-800 border-purple-200":"border-gray-200 text-gray-500 hover:text-gray-900"}`}>
                  {t==="dsa"?"DSA":t==="system_design"?"System design":"Behavioral"}
                </button>
              ))}
            </div>
            {(questions?.[qTab]||[]).map((q:any) => (
              <div key={q.id} className="bg-white border border-gray-100 rounded-lg mb-3 overflow-hidden">
                <button onClick={() => setOpenQ(openQ===q.id?null:q.id)}
                  className="w-full text-left px-4 py-3 flex items-center justify-between gap-3 hover:bg-gray-50">
                  <span className="text-sm font-medium">{q.question}</span>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {q.likelihood==="High" && <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded font-medium">High chance</span>}
                    <span className={`text-xs font-medium ${q.difficulty==="Easy"?"text-green-600":q.difficulty==="Hard"?"text-red-600":"text-amber-600"}`}>{q.difficulty||q.competency}</span>
                    <span className="text-gray-400 text-xs">{openQ===q.id?"▲":"▼"}</span>
                  </div>
                </button>
                {openQ===q.id && (
                  <div className="px-4 pb-4 border-t border-gray-100 text-sm text-gray-600 leading-relaxed">
                    {qTab==="behavioral"&&q.star_guide ? (
                      <div className="grid grid-cols-2 gap-2 mt-3">
                        {Object.entries(q.star_guide).map(([k,v]) => (
                          <div key={k} className="bg-gray-50 rounded-lg p-3">
                            <div className="text-xs font-medium text-purple-600 uppercase tracking-wide mb-1">{k}</div>
                            <p className="text-xs text-gray-600">{v as string}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-3">
                        {q.key_areas && <div className="flex flex-wrap gap-1 mb-3">{q.key_areas.map((a:string) => <span key={a} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded">{a}</span>)}</div>}
                        <p>{q.framework}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Techniques */}
        {tab==="techniques" && techniques && (
          <div className="space-y-5">
            <div className="bg-white border border-gray-100 rounded-xl p-5">
              <h3 className="font-medium mb-3">⭐ STAR method</h3>
              <p className="text-sm text-gray-500 mb-4">{techniques.star_method?.description}</p>
              <div className="grid grid-cols-2 gap-3">
                {["situation","task","action","result"].map((k) => (
                  <div key={k} className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs font-medium text-purple-600 uppercase tracking-wide mb-1">{k}</div>
                    <p className="text-xs text-gray-600 leading-relaxed">{techniques.star_method?.[k]}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-5">
              <h3 className="font-medium mb-4">🏗️ System design framework</h3>
              {techniques.system_design_framework?.steps?.map((s:any) => (
                <div key={s.step} className="flex gap-3 mb-4">
                  <div className="w-6 h-6 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">{s.step}</div>
                  <div>
                    <div className="text-sm font-medium">{s.title}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.description}</div>
                    {s.time_allocation && <div className="text-xs text-gray-400 mt-0.5">⏱ {s.time_allocation}</div>}
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-5">
              <h3 className="font-medium mb-4">⏱ Complexity cheatsheet</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-gray-50">
                      {["Structure","Access","Search","Insert","Delete"].map(h => <th key={h} className="text-left px-3 py-2 text-gray-500 font-medium">{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {techniques.complexity_cheatsheet?.map((r:any) => (
                      <tr key={r.structure} className="border-t border-gray-50">
                        <td className="px-3 py-2 font-medium">{r.structure}</td>
                        {["access","search","insert","delete"].map(k => <td key={k} className="px-3 py-2 text-gray-500 font-mono">{r[k]}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}