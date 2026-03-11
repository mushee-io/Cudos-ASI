"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Wallet,
  Cpu,
  Layers3,
  Sparkles,
  FileText,
  BarChart3,
  Play,
  ChevronRight,
  Cloud,
  Activity,
} from "lucide-react";

const demoRuns = [
  {
    id: "run-1",
    title: "Analyze decentralized GPU inference for AI-native startups",
    createdAt: "Today · 10:24",
    status: "Completed",
    output:
      "Decentralized GPU inference gives startups elastic access to compute, lowers concentration risk, and opens a new distribution layer for AI-native products.",
  },
  {
    id: "run-2",
    title: "Generate investor-ready brief for Mushee Agent Cloud",
    createdAt: "Today · 09:51",
    status: "Completed",
    output:
      "Mushee Agent Cloud is a multi-agent AI orchestration layer designed to route tasks across specialized agents on decentralized inference infrastructure.",
  },
];

const promptPresets = [
  "Analyze decentralized GPU inference for AI-native startups",
  "Create a short investor brief for Mushee Agent Cloud",
  "Compare centralized AI APIs with decentralized inference infrastructure",
  "Summarize why multi-agent AI matters for enterprise workflows",
];

const pipelineTemplate = [
  {
    key: "planner",
    title: "Planner Agent",
    icon: Layers3,
    desc: "Breaks the task into a clean execution plan.",
    output: "Defined task goal, structure, and execution path.",
  },
  {
    key: "research",
    title: "Research Agent",
    icon: FileText,
    desc: "Extracts context, angles, and supporting signals.",
    output: "Mapped infrastructure trends, startup need, and market timing.",
  },
  {
    key: "analyst",
    title: "Analyst Agent",
    icon: BarChart3,
    desc: "Turns context into a decision-ready viewpoint.",
    output: "Framed upside, tradeoffs, and ecosystem impact clearly.",
  },
  {
    key: "writer",
    title: "Writer Agent",
    icon: Sparkles,
    desc: "Produces the final polished output.",
    output: "Returned concise, investor-friendly final answer.",
  },
];

function Card({ children, className = "" }) {
  return <div className={`card ${className}`}>{children}</div>;
}

function Shell({ children }) {
  return <div className="page-shell">{children}</div>;
}

export default function MusheeAgentCloudDemo() {
  const [page, setPage] = useState("home");
  const [walletConnected, setWalletConnected] = useState(false);
  const [credits, setCredits] = useState(120);
  const [prompt, setPrompt] = useState(promptPresets[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedRun, setSelectedRun] = useState(demoRuns[0]);
  const [stageIndex, setStageIndex] = useState(4);

  const currentStages = useMemo(() => {
    return pipelineTemplate.map((stage, idx) => ({
      ...stage,
      status: isRunning ? (idx < stageIndex ? "done" : idx === stageIndex ? "running" : "idle") : "done",
    }));
  }, [isRunning, stageIndex]);

  function runDemo(nextPrompt) {
    const chosenPrompt = nextPrompt || prompt;
    setPrompt(chosenPrompt);
    setPage("run");
    setSelectedRun({
      id: `demo-${Date.now()}`,
      title: chosenPrompt,
      createdAt: "Live demo · now",
      status: "Running",
      output:
        "Mushee Agent Cloud coordinates specialized AI agents across a visible workflow, giving users a clean product layer for decentralized inference infrastructure.",
    });
    setIsRunning(true);
    setStageIndex(0);

    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      if (i >= 4) {
        clearInterval(timer);
        setStageIndex(4);
        setIsRunning(false);
        setSelectedRun((prev) => ({ ...prev, status: "Completed" }));
        setCredits((c) => Math.max(0, c - 5));
      } else {
        setStageIndex(i);
      }
    }, 900);
  }

  function Nav() {
    return (
      <div className="nav-wrap">
        <Shell>
          <div className="nav">
            <button onClick={() => setPage("home")} className="nav-title">
              Mushee Agent Cloud
            </button>

            <div className="nav-links">
              <button onClick={() => setPage("home")}>Home</button>
              <button onClick={() => setPage("dashboard")}>Dashboard</button>
              <button onClick={() => setPage("run")}>Live Run</button>
              <button onClick={() => setPage("deck")}>Pitch Deck</button>
            </div>

            <button
              onClick={() => setWalletConnected((v) => !v)}
              className="pill"
              style={{ cursor: "pointer" }}
            >
              <Wallet size={16} />
              {walletConnected ? "Testnet wallet connected" : "Connect testnet wallet"}
            </button>
          </div>
        </Shell>
      </div>
    );
  }

  function HomePage() {
    return (
      <Shell>
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="hero"
        >
          <Card className="hero-card">
            <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
              <div className="pill">AI-native demo for ASI:Cloud</div>
              <h1>AI agents working together to solve tasks.</h1>
              <p className="lead">
                Mushee Agent Cloud is a floating multi-agent demo that shows how one task can move across specialized
                agents on decentralized inference infrastructure.
              </p>
              <div style={{ marginTop: 14 }}>
                <span className="pill">
                  <Cloud size={16} /> Powered by ASI:Cloud positioning
                </span>
              </div>
              <div className="hero-actions">
                <button onClick={() => setPage("dashboard")} className="primary-btn">
                  View dashboard
                </button>
                <button onClick={() => runDemo(prompt)} className="secondary-btn">
                  Run live demo
                </button>
              </div>
            </div>

            <div className="prompt-box">
              <div className="prompt-row">
                <input className="input" value={prompt} onChange={(e) => setPrompt(e.target.value)} />
                <button onClick={() => runDemo(prompt)} className="primary-btn">
                  <Play size={16} /> Run with agents
                </button>
              </div>
            </div>
          </Card>
        </motion.section>

        <section className="section-grid-3">
          {[
            ["01", "Submit one task", "A single user prompt starts the visible multi-agent workflow."],
            ["02", "Agents coordinate", "Planner, research, analyst and writer agents each handle a clear role."],
            [
              "03",
              "Inference-ready architecture",
              "The product is designed as a front layer for decentralized inference infrastructure.",
            ],
          ].map(([n, title, text]) => (
            <Card key={n} className="feature-card">
              <div className="kicker">{n}</div>
              <div style={{ marginTop: 14, fontSize: 24, fontWeight: 700 }}>{title}</div>
              <div className="muted" style={{ marginTop: 12, lineHeight: 1.7 }}>
                {text}
              </div>
            </Card>
          ))}
        </section>

        <section style={{ marginTop: 32 }}>
          <div>
            <div className="kicker">Agent pipeline</div>
            <h2 className="section-title">One task. Four visible agents.</h2>
          </div>
          <div className="section-grid-4" style={{ marginTop: 18 }}>
            {pipelineTemplate.map((stage) => {
              const Icon = stage.icon;
              return (
                <Card key={stage.key} className="feature-card">
                  <div className="row-between" style={{ alignItems: "flex-start" }}>
                    <div>
                      <div className="icon-badge">
                        <Icon size={20} />
                      </div>
                      <div style={{ marginTop: 16, fontSize: 20, fontWeight: 700 }}>{stage.title}</div>
                      <div className="muted" style={{ marginTop: 8, lineHeight: 1.7 }}>
                        {stage.desc}
                      </div>
                    </div>
                    <span className="status ready">Ready</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        <section style={{ marginTop: 32, paddingBottom: 32 }}>
          <Card className="feature-card section-grid-2">
            <div>
              <div className="kicker">Infrastructure layer</div>
              <h3 className="section-title" style={{ fontSize: "clamp(26px, 4vw, 42px)" }}>
                Built to showcase real AI-native workload demand for decentralized inference.
              </h3>
            </div>
            <div style={{ display: "grid", gap: 12 }}>
              <div className="metric-box">Multi-agent execution</div>
              <div className="metric-box">GPU-backed inference positioning</div>
              <div className="metric-box">Developer-facing product layer</div>
            </div>
          </Card>
        </section>
      </Shell>
    );
  }

  function DashboardPage() {
    return (
      <Shell>
        <section style={{ paddingTop: 32 }}>
          <div className="dashboard-grid">
            <Card className="feature-card">
              <div className="kicker">Dashboard</div>
              <h1 className="section-title">Manage runs, credits and agent outputs.</h1>
              <div className="metric-grid">
                <div className="metric-box">
                  <div className="muted">Credits</div>
                  <div className="metric-number">{credits}</div>
                </div>
                <div className="metric-box">
                  <div className="muted">Agents per run</div>
                  <div className="metric-number">4</div>
                </div>
                <div className="metric-box">
                  <div className="muted">Mode</div>
                  <div className="metric-number">Testnet</div>
                </div>
              </div>
            </Card>

            <Card className="feature-card">
              <div style={{ fontWeight: 700 }}>Run new task</div>
              <div className="muted" style={{ marginTop: 6 }}>
                Use a prompt below to trigger the live demo pipeline.
              </div>
              <textarea className="textarea" value={prompt} onChange={(e) => setPrompt(e.target.value)} style={{ marginTop: 18 }} />
              <button onClick={() => runDemo(prompt)} className="primary-btn" style={{ marginTop: 14 }}>
                Run with agents
              </button>
            </Card>
          </div>
        </section>

        <section style={{ marginTop: 16, paddingBottom: 32 }}>
          <Card className="feature-card">
            <div style={{ fontWeight: 700 }}>Recent runs</div>
            <div className="muted" style={{ marginTop: 6 }}>
              Visible task history for the demo environment.
            </div>
            <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
              {demoRuns.map((run) => (
                <button
                  key={run.id}
                  className="run-item"
                  onClick={() => {
                    setSelectedRun(run);
                    setPage("run");
                    setIsRunning(false);
                    setStageIndex(4);
                  }}
                >
                  <div className="row-between" style={{ alignItems: "center", flexWrap: "wrap" }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{run.title}</div>
                      <div className="muted" style={{ marginTop: 6, fontSize: 14 }}>
                        {run.createdAt}
                      </div>
                    </div>
                    <div className="inline-meta">
                      <span>4 agents</span>
                      <span className="status completed">{run.status}</span>
                      <ChevronRight size={16} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </section>
      </Shell>
    );
  }

  function RunPage() {
    return (
      <Shell>
        <section style={{ paddingTop: 32 }}>
          <Card className="feature-card">
            <div className="kicker">Run details</div>
            <h1 className="section-title" style={{ maxWidth: 960 }}>
              {selectedRun.title}
            </h1>
            <div className="inline-meta" style={{ marginTop: 16 }}>
              <span>{selectedRun.createdAt}</span>
              <span>•</span>
              <span>4 agents</span>
              <span>•</span>
              <span className={`status ${isRunning ? "running" : "completed"}`}>{isRunning ? "Running" : selectedRun.status}</span>
            </div>
          </Card>
        </section>

        <section className="run-grid" style={{ marginTop: 16 }}>
          {currentStages.map((stage) => {
            const Icon = stage.icon;
            const isActive = stage.status === "running";
            return (
              <Card key={stage.key} className="feature-card">
                <div className="row-between" style={{ alignItems: "flex-start" }}>
                  <div>
                    <div className={`icon-badge ${isActive ? "pulse" : ""}`}>
                      <Icon size={20} />
                    </div>
                    <div style={{ marginTop: 16, fontSize: 20, fontWeight: 700 }}>{stage.title}</div>
                    <div className="muted" style={{ marginTop: 8, lineHeight: 1.7 }}>
                      {stage.desc}
                    </div>
                  </div>
                  <span className={`status ${stage.status}`}>{stage.status}</span>
                </div>
                <div className="muted" style={{ marginTop: 18, lineHeight: 1.7 }}>
                  {stage.output}
                </div>
              </Card>
            );
          })}
        </section>

        <section className="section-grid-2" style={{ marginTop: 16, paddingBottom: 32 }}>
          <Card className="feature-card">
            <div style={{ fontWeight: 700 }}>Final output</div>
            <div className="muted" style={{ marginTop: 14, maxWidth: 860, lineHeight: 1.9, fontSize: 18 }}>
              {selectedRun.output}
            </div>
          </Card>

          <Card className="feature-card">
            <div style={{ fontWeight: 700 }}>API preview</div>
            <div className="code-box" style={{ marginTop: 16 }}>
              <div>POST /api/run</div>
              <div style={{ opacity: 0.6, marginTop: 10 }}>{`{`}</div>
              <div style={{ paddingLeft: 16 }}>&quot;prompt&quot;: &quot;{selectedRun.title}&quot;</div>
              <div style={{ opacity: 0.6 }}>{`}`}</div>
            </div>
            <div style={{ marginTop: 16 }}>
              <span className="pill">
                <Cpu size={16} /> Testnet demo mode
              </span>
            </div>
          </Card>
        </section>
      </Shell>
    );
  }

  function DeckPage() {
    const slides = [
      [
        "What it is",
        "Mushee Agent Cloud is a multi-agent AI orchestration demo designed to showcase decentralized inference workflows through a clean product interface.",
      ],
      [
        "What we are building",
        "A user submits one task, then planner, research, analyst and writer agents coordinate the response in a visible pipeline.",
      ],
      [
        "Why it matters",
        "Most AI apps hide execution. We make the workflow visible, productized and ready for decentralized inference infrastructure.",
      ],
      [
        "Ecosystem value",
        "This drives practical demand for compute, gives developers a real front-end product layer, and turns infrastructure into something people can actually use.",
      ],
      [
        "Why now",
        "AI demand is exploding and products need alternatives to centralized inference bottlenecks.",
      ],
      [
        "Demo story",
        "Beautiful landing page, dashboard, live run view, testnet wallet connection, credits, and API positioning — all in one clean flow.",
      ],
    ];

    return (
      <Shell>
        <section style={{ paddingTop: 32, paddingBottom: 32 }}>
          <Card className="feature-card">
            <div className="kicker">Pitch deck notes</div>
            <h1 className="section-title">Presentation-ready structure for today.</h1>
            <div className="deck-list" style={{ marginTop: 24 }}>
              {slides.map(([title, text], index) => (
                <div key={title} className="soft-box">
                  <div className="kicker">Slide {index + 1}</div>
                  <div style={{ marginTop: 10, fontSize: 22, fontWeight: 700 }}>{title}</div>
                  <div className="muted" style={{ marginTop: 8, lineHeight: 1.7 }}>
                    {text}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </Shell>
    );
  }

  return (
    <main>
      <Nav />
      {page === "home" && <HomePage />}
      {page === "dashboard" && <DashboardPage />}
      {page === "run" && <RunPage />}
      {page === "deck" && <DeckPage />}

      <Shell>
        <Card className="footer-card">
          <span>Mushee Agent Cloud · Multi-agent AI orchestration for decentralized inference infrastructure.</span>
          <span className="pill hide-mobile">
            <Activity size={16} /> Demo ready
          </span>
        </Card>
      </Shell>
    </main>
  );
}
