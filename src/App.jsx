import { useState, useEffect } from "react";

const STEPS = [
  {
    id: 1,
    phase: "warmup",
    phaseLabel: "Phase 1 — Warmup",
    title: "Claude 101",
    time: "~1 hr",
    needsKey: false,
    link: "https://anthropic.skilljar.com/claude-101",
    project: "Smart Code Comment Generator",
    projectDesc: "Paste any Java or Kotlin function into Claude and get a well-formatted Javadoc comment back. Practice writing clear, structured prompts with real developer content.",
    stack: ["Java", "Kotlin", "Claude.ai", "No code needed"],
    highlight: false,
  },
  {
    id: 2,
    phase: "warmup",
    title: "AI Fluency: Framework & Foundations",
    time: "~3 hrs",
    needsKey: false,
    link: "https://anthropic.skilljar.com/ai-fluency-framework-and-foundations",
    project: "Prompt Comparison Notebook",
    projectDesc: "Document 10 different prompts you tested — what you tried, what worked, what failed and why. Keep it in a GitHub README so it's visible to employers.",
    stack: ["Markdown", "GitHub", "No code needed"],
    highlight: false,
  },
  {
    id: 3,
    phase: "dev",
    phaseLabel: "Phase 2 — Developer Core",
    title: "Claude Code 101",
    time: "~1 hr",
    needsKey: true,
    link: "https://anthropic.skilljar.com/claude-code-101",
    project: "AI-Assisted Android Bug Fixer",
    projectDesc: "Build a fresh simple Android to-do app from scratch, then use Claude Code to find bugs, suggest improvements, and write missing JUnit test cases.",
    stack: ["Claude Code", "Android SDK", "JUnit", "Git"],
    highlight: false,
  },
  {
    id: 4,
    phase: "dev",
    title: "Claude Code in Action",
    time: "~2 hrs",
    needsKey: false,
    link: "https://anthropic.skilljar.com/claude-code-in-action",
    project: "Automated PR Description Writer",
    projectDesc: "A script that reads your latest GitHub diff and generates a professional pull request description automatically. Directly useful in your real dev workflow.",
    stack: ["Python", "GitHub CLI", "Claude Code SDK", "Bash"],
    highlight: false,
  },
  {
    id: 5,
    phase: "dev",
    title: "Building with the Claude API",
    time: "~8 hrs",
    needsKey: false,
    link: "https://anthropic.skilljar.com/building-with-the-claude-api",
    project: "Privacy Policy Analyzer API",
    projectDesc: "A Spring Boot REST API that accepts any privacy policy text and returns a plain-English breakdown — what data is collected, stored, shared, and with whom.",
    stack: ["Spring Boot", "Claude API", "Java", "REST", "MySQL"],
    highlight: true,
  },
  {
    id: 6,
    phase: "advanced",
    phaseLabel: "Phase 3 — Advanced",
    title: "Introduction to MCP",
    time: "~2 hrs",
    needsKey: false,
    link: "https://anthropic.skilljar.com/introduction-to-model-context-protocol",
    project: "GitHub MCP Server",
    projectDesc: "Build an MCP server that connects Claude to your GitHub repos. Ask Claude: 'What issues are open?' or 'Summarize my last 5 commits.' Great intro to agentic tool-use.",
    stack: ["Python", "MCP SDK", "GitHub API", "Claude Desktop"],
    highlight: false,
  },
  {
    id: 7,
    phase: "advanced",
    title: "Advanced MCP Topics",
    time: "~2 hrs",
    needsKey: false,
    link: "https://anthropic.skilljar.com/advanced-model-context-protocol",
    project: "News Digest MCP Server",
    projectDesc: "An MCP server that fetches top tech news from a public RSS feed and lets Claude summarize, filter by topic, or explain any article on demand.",
    stack: ["Python", "MCP SDK", "RSS / NewsAPI", "Claude Desktop"],
    highlight: true,
  },
  {
    id: 8,
    phase: "advanced",
    title: "Introduction to Subagents",
    time: "~1 hr",
    needsKey: false,
    link: "https://anthropic.skilljar.com/introduction-to-subagents",
    project: "Autonomous Code Review Agent",
    projectDesc: "A multi-step agent that takes a GitHub repo link, reads the code, identifies security vulnerabilities, suggests fixes, and outputs a structured report — all autonomously.",
    stack: ["Python", "Claude Subagents", "GitHub API", "Security rules", "PDF output"],
    highlight: true,
  },
];

const PHASE_COLORS = {
  warmup: { color: "#4cc9f0", bg: "rgba(76,201,240,0.1)", border: "rgba(76,201,240,0.25)" },
  dev: { color: "#c77dff", bg: "rgba(199,125,255,0.1)", border: "rgba(199,125,255,0.25)" },
  advanced: { color: "#f4a261", bg: "rgba(244,162,97,0.1)", border: "rgba(244,162,97,0.25)" },
};

const STATUS = {
  locked: { label: "Locked", icon: "🔒", color: "#888899" },
  in_progress: { label: "In Progress", icon: "⚡", color: "#f4a261" },
  course_done: { label: "Course Done", icon: "📘", color: "#4cc9f0" },
  done: { label: "Complete", icon: "✅", color: "#52b788" },
};

const STORAGE_KEY = "atharv-academy-progress-v1";

export default function App() {
  const [progress, setProgress] = useState({});
  const [notes, setNotes] = useState({});
  const [editingNote, setEditingNote] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState("roadmap");
  const [expandedStep, setExpandedStep] = useState(null);

  // Load from storage
  useEffect(() => {
    function load() {
      try {
        const r = localStorage.getItem(STORAGE_KEY);
        if (r) {
          const data = JSON.parse(r);
          setProgress(data.progress || {});
          setNotes(data.notes || {});
        }
      } catch (_) {}
      setLoaded(true);
    }
    load();
  }, []);

  // Save to storage
  function save(newProgress, newNotes) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ progress: newProgress, notes: newNotes }));
    } catch (_) {}
  }

  function getStatus(id) {
    return progress[id] || "locked";
  }

  function cycleStatus(id) {
    const order = ["locked", "in_progress", "course_done", "done"];
    const cur = getStatus(id);
    const next = order[(order.indexOf(cur) + 1) % order.length];
    const newProg = { ...progress, [id]: next };
    setProgress(newProg);
    save(newProg, notes);
  }

  function saveNote(id) {
    const newNotes = { ...notes, [id]: noteText };
    setNotes(newNotes);
    save(progress, newNotes);
    setEditingNote(null);
    setNoteText("");
  }

  function openNote(id) {
    setNoteText(notes[id] || "");
    setEditingNote(id);
  }

  const completedCount = STEPS.filter(s => getStatus(s.id) === "done").length;
  const inProgressCount = STEPS.filter(s => getStatus(s.id) === "in_progress" || getStatus(s.id) === "course_done").length;
  const totalHours = STEPS.reduce((a, s) => a + parseFloat(s.time.replace("~", "").replace(" hrs", "").replace(" hr", "")), 0);
  const doneHours = STEPS.filter(s => getStatus(s.id) === "done").reduce((a, s) => a + parseFloat(s.time.replace("~", "").replace(" hrs", "").replace(" hr", "")), 0);
  const pct = Math.round((completedCount / STEPS.length) * 100);

  if (!loaded) return (
    <div style={{ background: "#0f0f13", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: "#888899", fontFamily: "Inter, sans-serif" }}>
      Loading your progress...
    </div>
  );

  return (
    <div style={{ background: "#0f0f13", minHeight: "100vh", fontFamily: "'Inter', sans-serif", color: "#e8e8f0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #0f0f13; } ::-webkit-scrollbar-thumb { background: #2a2a38; border-radius: 3px; }
        .step-card { transition: border-color 0.2s, box-shadow 0.2s; }
        .step-card:hover { border-color: rgba(199,125,255,0.3) !important; box-shadow: 0 4px 24px rgba(199,125,255,0.05); }
        .btn { cursor: pointer; transition: all 0.15s; border: none; font-family: 'Inter', sans-serif; }
        .btn:hover { filter: brightness(1.15); }
        .tab { cursor: pointer; transition: all 0.2s; }
        .status-btn { cursor: pointer; transition: all 0.15s; }
        .status-btn:hover { filter: brightness(1.2); transform: scale(1.02); }
        textarea { resize: vertical; font-family: 'Inter', sans-serif; }
        .expand-btn { cursor: pointer; background: none; border: none; color: #888899; font-size: 12px; padding: 4px 8px; border-radius: 4px; transition: all 0.15s; }
        .expand-btn:hover { background: rgba(255,255,255,0.05); color: #e8e8f0; }
      `}</style>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0f0f13 0%, #1a0a2e 60%, #0f0f13 100%)", borderBottom: "1px solid #2a2a38", padding: "40px 24px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -80, left: "50%", transform: "translateX(-50%)", width: 500, height: 250, background: "radial-gradient(ellipse, rgba(199,125,255,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ display: "inline-block", background: "rgba(199,125,255,0.1)", border: "1px solid rgba(199,125,255,0.3)", color: "#c77dff", fontSize: 11, fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase", padding: "4px 14px", borderRadius: 20, marginBottom: 16, fontFamily: "JetBrains Mono, monospace" }}>
          Atharv Khunte · AI Learning Path
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 700, letterSpacing: -0.5, marginBottom: 8, background: "linear-gradient(135deg, #fff, #c77dff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Anthropic Academy Tracker
        </h1>
        <p style={{ color: "#888899", fontSize: 14, marginBottom: 28 }}>8 courses · 8 projects · your path to an AI job</p>

        {/* Stats */}
        <div style={{ display: "flex", justifyContent: "center", gap: 32, marginBottom: 28, flexWrap: "wrap" }}>
          {[
            { val: `${completedCount}/8`, label: "Completed" },
            { val: `${inProgressCount}`, label: "In Progress" },
            { val: `${Math.round(doneHours)}h`, label: "Hours Done" },
            { val: `${pct}%`, label: "Progress" },
          ].map(s => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#c77dff", fontFamily: "JetBrains Mono, monospace" }}>{s.val}</div>
              <div style={{ fontSize: 11, color: "#888899", textTransform: "uppercase", letterSpacing: "0.8px" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div style={{ maxWidth: 500, margin: "0 auto" }}>
          <div style={{ height: 6, background: "#1e1e28", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg, #7b2fff, #c77dff)", borderRadius: 3, transition: "width 0.5s ease" }} />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", justifyContent: "center", gap: 4, padding: "20px 24px 0", borderBottom: "1px solid #2a2a38" }}>
        {["roadmap", "summary"].map(tab => (
          <div key={tab} className="tab" onClick={() => setActiveTab(tab)} style={{ padding: "8px 20px", borderRadius: "8px 8px 0 0", fontSize: 13, fontWeight: 600, background: activeTab === tab ? "#16161d" : "transparent", color: activeTab === tab ? "#c77dff" : "#888899", borderBottom: activeTab === tab ? "2px solid #c77dff" : "2px solid transparent", textTransform: "capitalize" }}>
            {tab === "roadmap" ? "📋 Roadmap" : "📊 Summary"}
          </div>
        ))}
      </div>

      {/* Content */}
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "32px 20px 60px" }}>

        {activeTab === "roadmap" && (
          <div>
            {STEPS.map((step, idx) => {
              const status = getStatus(step.id);
              const st = STATUS[status];
              const pc = PHASE_COLORS[step.phase];
              const isExpanded = expandedStep === step.id;
              const isDone = status === "done";
              const hasNote = notes[step.id];

              return (
                <div key={step.id}>
                  {/* Phase header */}
                  {step.phaseLabel && (
                    <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "32px 0 16px" }}>
                      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", fontFamily: "JetBrains Mono, monospace", padding: "4px 14px", borderRadius: 20, background: pc.bg, color: pc.color, border: `1px solid ${pc.border}` }}>
                        {step.phaseLabel}
                      </div>
                      <div style={{ flex: 1, height: 1, background: "#2a2a38" }} />
                    </div>
                  )}

                  {/* Step card */}
                  <div style={{ display: "flex", gap: 16, marginBottom: 16, position: "relative" }}>
                    {/* Connector line */}
                    {idx < STEPS.length - 1 && (
                      <div style={{ position: "absolute", left: 19, top: 44, width: 2, height: "calc(100% + 16px)", background: isDone ? "linear-gradient(to bottom, #52b788, rgba(82,183,136,0.1))" : "linear-gradient(to bottom, #2a2a38, transparent)", zIndex: 0 }} />
                    )}

                    {/* Step number */}
                    <div style={{ flexShrink: 0, width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "JetBrains Mono, monospace", fontWeight: 700, fontSize: 13, border: `2px solid ${isDone ? "#52b788" : pc.color}`, background: isDone ? "rgba(82,183,136,0.1)" : "#16161d", color: isDone ? "#52b788" : pc.color, position: "relative", zIndex: 1 }}>
                      {isDone ? "✓" : `0${step.id}`}
                    </div>

                    {/* Card */}
                    <div className="step-card" style={{ flex: 1, background: isDone ? "rgba(82,183,136,0.04)" : "#16161d", border: `1px solid ${isDone ? "rgba(82,183,136,0.2)" : "#2a2a38"}`, borderRadius: 12, padding: "16px 20px", opacity: isDone ? 0.85 : 1 }}>

                      {/* Top row */}
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                        <div>
                          <div style={{ fontSize: 15, fontWeight: 700, color: "#e8e8f0", marginBottom: 4 }}>{step.title}</div>
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                            <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", padding: "2px 8px", borderRadius: 20, background: "rgba(82,183,136,0.1)", color: "#52b788", border: "1px solid rgba(82,183,136,0.2)" }}>Free</span>
                            <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", padding: "2px 8px", borderRadius: 20, background: "rgba(76,201,240,0.08)", color: "#4cc9f0", border: "1px solid rgba(76,201,240,0.2)" }}>{step.time}</span>
                            {step.needsKey && <span style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", padding: "2px 8px", borderRadius: 20, background: "rgba(244,162,97,0.08)", color: "#f4a261", border: "1px solid rgba(244,162,97,0.2)" }}>Needs API Key</span>}
                          </div>
                        </div>

                        {/* Status button */}
                        <div className="status-btn" onClick={() => cycleStatus(step.id)} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.04)", border: "1px solid #2a2a38", borderRadius: 8, padding: "6px 12px", cursor: "pointer", userSelect: "none" }}>
                          <span style={{ fontSize: 14 }}>{st.icon}</span>
                          <span style={{ fontSize: 12, fontWeight: 600, color: st.color }}>{st.label}</span>
                          <span style={{ fontSize: 10, color: "#888899" }}>›</span>
                        </div>
                      </div>

                      {/* Course link */}
                      <a href={step.link} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(199,125,255,0.07)", border: "1px solid rgba(199,125,255,0.18)", color: "#c77dff", textDecoration: "none", fontSize: 11, fontFamily: "JetBrains Mono, monospace", padding: "4px 10px", borderRadius: 6, marginBottom: 12 }}>
                        🔗 {step.link.replace("https://", "")}
                      </a>

                      {/* Divider */}
                      <div style={{ height: 1, background: "#2a2a38", margin: "10px 0" }} />

                      {/* Project */}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: step.highlight ? "#f4a261" : "#c77dff", textTransform: "uppercase", letterSpacing: "1.5px", fontFamily: "JetBrains Mono, monospace" }}>
                          {step.highlight ? "⭐ Portfolio Highlight" : "⚡ Mini Project"}
                        </div>
                        <button className="expand-btn" onClick={() => setExpandedStep(isExpanded ? null : step.id)}>
                          {isExpanded ? "▲ less" : "▼ more"}
                        </button>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#e8e8f0", margin: "4px 0" }}>{step.project}</div>

                      {isExpanded && (
                        <div>
                          <div style={{ fontSize: 13, color: "#888899", lineHeight: 1.6, marginBottom: 10 }}>{step.projectDesc}</div>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
                            {step.stack.map(t => (
                              <span key={t} style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", background: "#1e1e28", border: "1px solid #2a2a38", color: "#888899", padding: "2px 8px", borderRadius: 4 }}>{t}</span>
                            ))}
                          </div>

                          {/* Notes */}
                          {editingNote === step.id ? (
                            <div>
                              <textarea value={noteText} onChange={e => setNoteText(e.target.value)} placeholder="Add your notes, GitHub link, learnings..." rows={3} style={{ width: "100%", background: "#1e1e28", border: "1px solid #2a2a38", borderRadius: 8, padding: "10px 12px", color: "#e8e8f0", fontSize: 13, outline: "none", marginBottom: 8 }} />
                              <div style={{ display: "flex", gap: 8 }}>
                                <button className="btn" onClick={() => saveNote(step.id)} style={{ background: "#c77dff", color: "#0f0f13", borderRadius: 6, padding: "6px 14px", fontSize: 12, fontWeight: 700 }}>Save</button>
                                <button className="btn" onClick={() => setEditingNote(null)} style={{ background: "#2a2a38", color: "#888899", borderRadius: 6, padding: "6px 14px", fontSize: 12 }}>Cancel</button>
                              </div>
                            </div>
                          ) : (
                            <div onClick={() => openNote(step.id)} style={{ background: "#1e1e28", border: "1px dashed #2a2a38", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: hasNote ? "#e8e8f0" : "#888899", cursor: "pointer", fontStyle: hasNote ? "normal" : "italic" }}>
                              {hasNote ? `📝 ${notes[step.id]}` : "＋ Click to add notes, GitHub link, or learnings..."}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "summary" && (
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>📊 Your Progress Summary</div>

            {/* Big progress circle */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
              <div style={{ position: "relative", width: 140, height: 140 }}>
                <svg width="140" height="140" viewBox="0 0 140 140">
                  <circle cx="70" cy="70" r="58" fill="none" stroke="#2a2a38" strokeWidth="10" />
                  <circle cx="70" cy="70" r="58" fill="none" stroke="#c77dff" strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 58}`}
                    strokeDashoffset={`${2 * Math.PI * 58 * (1 - pct / 100)}`}
                    transform="rotate(-90 70 70)"
                    style={{ transition: "stroke-dashoffset 0.8s ease" }}
                  />
                </svg>
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ fontSize: 28, fontWeight: 700, color: "#c77dff", fontFamily: "JetBrains Mono, monospace" }}>{pct}%</div>
                  <div style={{ fontSize: 11, color: "#888899" }}>done</div>
                </div>
              </div>
            </div>

            {/* Phase breakdown */}
            {["warmup", "dev", "advanced"].map(phase => {
              const phaseSteps = STEPS.filter(s => s.phase === phase);
              const phaseDone = phaseSteps.filter(s => getStatus(s.id) === "done").length;
              const pc = PHASE_COLORS[phase];
              const phaseLabel = { warmup: "Phase 1 — Warmup", dev: "Phase 2 — Developer Core", advanced: "Phase 3 — Advanced" }[phase];
              return (
                <div key={phase} style={{ background: "#16161d", border: "1px solid #2a2a38", borderRadius: 12, padding: "16px 20px", marginBottom: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: pc.color }}>{phaseLabel}</div>
                    <div style={{ fontSize: 12, color: "#888899", fontFamily: "JetBrains Mono, monospace" }}>{phaseDone}/{phaseSteps.length}</div>
                  </div>
                  <div style={{ height: 4, background: "#2a2a38", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(phaseDone / phaseSteps.length) * 100}%`, background: pc.color, borderRadius: 2, transition: "width 0.5s" }} />
                  </div>
                </div>
              );
            })}

            {/* Per-step status table */}
            <div style={{ background: "#16161d", border: "1px solid #2a2a38", borderRadius: 12, overflow: "hidden", marginTop: 24 }}>
              <div style={{ padding: "14px 20px", borderBottom: "1px solid #2a2a38", fontSize: 13, fontWeight: 700 }}>All Steps</div>
              {STEPS.map((step, i) => {
                const status = getStatus(step.id);
                const st = STATUS[status];
                return (
                  <div key={step.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 20px", borderBottom: i < STEPS.length - 1 ? "1px solid #1e1e28" : "none" }}>
                    <span style={{ fontSize: 16 }}>{st.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#e8e8f0" }}>{step.title}</div>
                      <div style={{ fontSize: 11, color: "#888899" }}>{step.project}</div>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 600, color: st.color, fontFamily: "JetBrains Mono, monospace" }}>{st.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Notes with content */}
            {Object.keys(notes).filter(id => notes[id]).length > 0 && (
              <div style={{ marginTop: 24 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>📝 Your Notes</div>
                {Object.keys(notes).filter(id => notes[id]).map(id => {
                  const step = STEPS.find(s => s.id === parseInt(id));
                  return (
                    <div key={id} style={{ background: "#16161d", border: "1px solid #2a2a38", borderRadius: 10, padding: "12px 16px", marginBottom: 10 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#c77dff", marginBottom: 4 }}>{step?.title}</div>
                      <div style={{ fontSize: 13, color: "#e8e8f0" }}>{notes[id]}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
