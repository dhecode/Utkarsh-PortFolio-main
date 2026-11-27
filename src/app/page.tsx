"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  agentPassages,
  agentPresets,
  caseStudies,
  experienceSpans,
  moreBuilds,
  profile,
  signals,
  thesis,
  tickerResults,
  toolbox,
} from "@/data/portfolio";

/* ── Lightweight Okapi BM25 Local Retriever (zero network calls) ── */
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.#]+/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

function queryBM25(query: string) {
  const qTokens = tokenize(query);
  if (qTokens.length === 0) return null;

  const docs = agentPassages.map((p) => ({
    ...p,
    tokens: tokenize(p.text + " " + p.source),
  }));
  const avgdl = docs.reduce((acc, d) => acc + d.tokens.length, 0) / docs.length;
  const k1 = 1.4;
  const b = 0.75;
  const N = docs.length;

  const scored = docs.map((doc) => {
    let score = 0;
    const tfMap: Record<string, number> = {};
    for (const t of doc.tokens) tfMap[t] = (tfMap[t] || 0) + 1;

    for (const qt of qTokens) {
      const df = docs.filter((d) => d.tokens.includes(qt)).length;
      if (df === 0) continue;
      const idf = Math.log((N - df + 0.5) / (df + 0.5) + 1);
      const tf = tfMap[qt] || 0;
      score +=
        idf * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + b * (doc.tokens.length / avgdl))));
    }
    return { ...doc, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((s) => s.score > 0.4).slice(0, 2);
  if (top.length === 0) {
    return {
      abstained: true,
      topScore: scored[0]?.score ?? 0,
      answer:
        "Evidence below threshold — I abstain rather than hallucinate. Try asking about Codezyng, Mosaic Marketing, AI Bot Store, his tech stack, or education.",
      citations: [] as string[],
    };
  }
  return {
    abstained: false,
    topScore: top[0].score,
    answer: top.map((t) => t.text).join(" "),
    citations: top.map((t) => t.source),
  };
}

/* ── Interactive Founder & AI Agent Graph Canvas ── */
interface GraphNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  fault: boolean;
  recovering: boolean;
}

function AgentGraphCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [events, setEvents] = useState<string[]>([
    "● routed lead-bot#04 → Telegram",
    "● shipped ios-build#30k · 99.8% crash-free",
    "● optimized api#12 → −62% latency",
  ]);
  const nodesRef = useRef<GraphNode[]>([]);
  const hoverIdxRef = useRef<number>(-1);

  useEffect(() => {
    const labels = [
      "founder.core",
      "ai.router",
      "rag.eval",
      "next.ui",
      "node.api",
      "swift.ios",
      "pg.store",
      "bot.worker",
      "ml.model",
      "docker.pod",
      "stripe.pay",
      "etl.pipe",
    ];
    nodesRef.current = labels.map((label, i) => ({
      x: 70 + ((i * 97) % 340),
      y: 60 + ((i * 73) % 260),
      vx: ((i % 3) - 1) * 0.25 + 0.12,
      vy: (((i + 1) % 3) - 1) * 0.22 + 0.1,
      label,
      fault: i === 2,
      recovering: false,
    }));

    let raf = 0;
    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const lineColor = isLight ? "rgba(18,18,23,0.22)" : "rgba(243,241,237,0.22)";
      const nodeColor = isLight ? "rgba(18,18,23,0.75)" : "rgba(243,241,237,0.82)";
      const nodes = nodesRef.current;

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 28 || n.x > w - 28) n.vx *= -1;
        if (n.y < 28 || n.y > h - 28) n.vy *= -1;
      }

      // Draw edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle =
              nodes[i].fault || nodes[j].fault ? "rgba(255,92,57,0.35)" : lineColor;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach((n, idx) => {
        const isHovered = idx === hoverIdxRef.current;
        const radius = isHovered ? 6.5 : n.fault ? 5.5 : 3.8;

        if (n.fault || isHovered) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, radius + 9, 0, Math.PI * 2);
          ctx.strokeStyle = n.fault
            ? "rgba(255,92,57,0.55)"
            : "rgba(56,189,248,0.45)";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = n.fault
          ? "#ff5c39"
          : n.recovering
            ? "#34d399"
            : isHovered
              ? "#38bdf8"
              : nodeColor;
        ctx.fill();

        if (isHovered || n.fault) {
          ctx.font = '11px "JetBrains Mono", monospace';
          ctx.fillStyle = isLight ? "#121217" : "#f3f1ed";
          ctx.fillText(n.label, n.x + 10, n.y + 4);
        }
      });

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * e.currentTarget.width;
    const y = ((e.clientY - rect.top) / rect.height) * e.currentTarget.height;
    let found = -1;
    nodesRef.current.forEach((n, i) => {
      if (Math.hypot(n.x - x, n.y - y) < 22) found = i;
    });
    hoverIdxRef.current = found;
  };

  const handleClick = () => {
    const idx = hoverIdxRef.current;
    if (idx === -1) return;
    const target = nodesRef.current[idx];
    target.fault = true;
    setEvents((prev) => [
      `● fault injected in ${target.label} → auto-rerouting`,
      ...prev.slice(0, 2),
    ]);
    setTimeout(() => {
      target.fault = false;
      target.recovering = true;
      setEvents((prev) => [
        `● ${target.label} recovered · 0 dropped requests`,
        ...prev.slice(0, 2),
      ]);
      setTimeout(() => {
        target.recovering = false;
      }, 1500);
    }, 900);
  };

  return (
    <div style={{ position: "relative" }}>
      <div
        className="card"
        style={{
          position: "relative",
          overflow: "hidden",
          padding: 18,
          background:
            "radial-gradient(circle at 65% 35%, rgba(255,92,57,0.14), transparent 62%), var(--bg-card)",
        }}
      >
        {/* Top bar inside graph card */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <span
            className="font-mono"
            style={{ fontSize: 11, color: "var(--text-muted)", letterSpacing: "0.06em" }}
          >
            LIVE · AGENT GRAPH ↳ click node to test recovery
          </span>
          <span className="pulse-dot" />
        </div>

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          width={440}
          height={320}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => (hoverIdxRef.current = -1)}
          onClick={handleClick}
          style={{ width: "100%", height: "auto", display: "block", cursor: "crosshair" }}
        />

        {/* Floating agent pills */}
        <div
          className="font-mono"
          style={{
            position: "absolute",
            top: 66,
            right: 26,
            padding: "5px 10px",
            borderRadius: 6,
            background: "#ff5c39",
            color: "#09090b",
            fontSize: 10,
            fontWeight: 700,
            boxShadow: "0 8px 24px rgba(255,92,57,0.35)",
            pointerEvents: "none",
          }}
        >
          founder.agent · shipping
        </div>
        <div
          className="font-mono"
          style={{
            position: "absolute",
            bottom: 84,
            left: 24,
            padding: "5px 10px",
            borderRadius: 6,
            background: "#34d399",
            color: "#09090b",
            fontSize: 10,
            fontWeight: 700,
            boxShadow: "0 8px 24px rgba(52,211,153,0.28)",
            pointerEvents: "none",
          }}
        >
          eval.agent · 0.98 grounded
        </div>

        {/* Event log */}
        <div
          style={{
            marginTop: 10,
            paddingTop: 10,
            borderTop: "1px solid var(--border)",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {events.map((ev, i) => (
            <div
              key={i}
              className="font-mono"
              style={{
                fontSize: 11,
                color: i === 0 ? "var(--text-dim)" : "var(--text-muted)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {ev}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Main Page ── */
export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [activeSpanId, setActiveSpanId] = useState<string>(experienceSpans[0].id);
  const [agentInput, setAgentInput] = useState("");
  const [agentLog, setAgentLog] = useState<
    Array<{ q: string; answer: string; citations: string[]; score: number; abstained: boolean }>
  >([]);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactMsg, setContactMsg] = useState("");
  const [imgSrc, setImgSrc] = useState(profile.photo);
  const [activeSection, setActiveSection] = useState("INTRO");
  const [istTime, setIstTime] = useState("15:50:00 IST");

  // Live IST clock
  useEffect(() => {
    const tick = () => {
      try {
        const now = new Date();
        const fmt = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setIstTime(`${fmt} IST`);
      } catch {
        setIstTime("IST");
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Theme sync
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Keyboard shortcuts: Cmd/Ctrl+K menu, T theme
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      } else if (
        e.key.toLowerCase() === "t" &&
        !["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)
      ) {
        setTheme((t) => (t === "dark" ? "light" : "dark"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scroll section spy
  useEffect(() => {
    const sections = [
      { id: "intro", label: "INTRO" },
      { id: "thesis", label: "THESIS" },
      { id: "runs", label: "SELECTED RUNS" },
      { id: "experience", label: "TRACE" },
      { id: "agent", label: "ASK AGENT" },
      { id: "signal", label: "SIGNAL" },
      { id: "toolbox", label: "TOOLBOX" },
      { id: "contact", label: "CONTACT" },
    ];
    const onScroll = () => {
      const y = window.scrollY + 240;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= y) {
          setActiveSection(sections[i].label);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeSpan = useMemo(
    () => experienceSpans.find((s) => s.id === activeSpanId) || experienceSpans[0],
    [activeSpanId]
  );

  const runAgentQuery = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    const res = queryBM25(trimmed);
    if (!res) return;
    setAgentLog((prev) => [
      {
        q: trimmed,
        answer: res.answer,
        citations: res.citations,
        score: res.topScore,
        abstained: res.abstained,
      },
      ...prev,
    ]);
    setAgentInput("");
  };

  const cmdItems = [
    { label: "01 · Thesis", action: () => document.getElementById("thesis")?.scrollIntoView() },
    { label: "02 · Selected Runs (Case Files)", action: () => document.getElementById("runs")?.scrollIntoView() },
    { label: "03 · Experience Trace", action: () => document.getElementById("experience")?.scrollIntoView() },
    { label: "04 · Ask Utkarsh Agent (BM25)", action: () => document.getElementById("agent")?.scrollIntoView() },
    { label: "05 · Signal & Scale", action: () => document.getElementById("signal")?.scrollIntoView() },
    { label: "06 · Toolbox", action: () => document.getElementById("toolbox")?.scrollIntoView() },
    { label: "07 · Contact", action: () => document.getElementById("contact")?.scrollIntoView() },
    { label: "Toggle Dark / Light Theme (T)", action: () => setTheme((t) => (t === "dark" ? "light" : "dark")) },
    { label: "Open GitHub (@dhecode) ↗", action: () => window.open(profile.github, "_blank") },
    { label: "Open LinkedIn ↗", action: () => window.open(profile.linkedin, "_blank") },
    { label: "Open Résumé PDF ↗", action: () => window.open(profile.resume, "_blank") },
  ].filter((item) => item.label.toLowerCase().includes(cmdQuery.toLowerCase()));

  return (
    <div className="grid-overlay" style={{ minHeight: "100vh" }}>
      {/* ── Top Sticky Editorial Bar ── */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backdropFilter: "blur(16px)",
          background: "color-mix(in srgb, var(--bg) 82%, transparent)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          className="container"
          style={{
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <a
            href="#intro"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              textDecoration: "none",
              color: "var(--text)",
            }}
          >
            <div
              className="font-serif-italic"
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                border: "1px solid var(--border-strong)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
              }}
            >
              {profile.monogram}
            </div>
            <span
              className="font-mono hide-mobile"
              style={{ fontSize: 12, letterSpacing: "0.08em", fontWeight: 600 }}
            >
              {profile.name.toUpperCase()}
            </span>
          </a>

          {/* Center active section pill */}
          <div
            className="font-mono"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              borderRadius: 999,
              border: "1px solid var(--border)",
              background: "var(--bg-card)",
              fontSize: 11,
              letterSpacing: "0.1em",
              color: "var(--text-dim)",
            }}
          >
            <span className="pulse-dot" />
            {activeSection}
          </div>

          {/* Right controls */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              onClick={() => setCmdOpen(true)}
              className="btn-outline font-mono"
              style={{ padding: "7px 14px", fontSize: 12 }}
            >
              Menu{" "}
              <span
                style={{
                  padding: "2px 6px",
                  borderRadius: 4,
                  border: "1px solid var(--border)",
                  fontSize: 10,
                  color: "var(--text-muted)",
                }}
              >
                ⌘K
              </span>
            </button>
            <button
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label="Toggle theme"
              className="btn-outline"
              style={{ width: 34, height: 34, padding: 0, justifyContent: "center" }}
            >
              ◐
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* ── HERO ── */}
        <section id="intro" style={{ paddingTop: 48, paddingBottom: 32 }}>
          <div className="container">
            {/* Metadata bar */}
            <div
              className="font-mono"
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 12,
                fontSize: 11,
                color: "var(--text-muted)",
                letterSpacing: "0.08em",
                marginBottom: 42,
              }}
            >
              <div>
                <div>{profile.roleLine}</div>
                <div style={{ marginTop: 4 }}>{profile.prevLine}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div>
                  {profile.locationLabel} · {istTime}
                </div>
                <div style={{ marginTop: 4 }}>{profile.coords}</div>
              </div>
            </div>

            <div className="hero-grid">
              {/* Left */}
              <div>
                {/* Avatar + availability */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "6px 14px 6px 6px",
                    borderRadius: 999,
                    border: "1px solid var(--border)",
                    background: "var(--bg-card)",
                    marginBottom: 28,
                  }}
                >
                  <img
                    src={imgSrc}
                    onError={() => setImgSrc(profile.fallbackPhoto)}
                    alt={profile.name}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "1px solid var(--border-strong)",
                    }}
                  />
                  <span className="pulse-dot" />
                  <span className="font-mono" style={{ fontSize: 11, color: "var(--text-dim)" }}>
                    {profile.availability}
                  </span>
                </div>

                <h1
                  style={{
                    fontSize: "clamp(40px, 5.4vw, 66px)",
                    fontWeight: 700,
                    lineHeight: 1.04,
                    letterSpacing: "-0.035em",
                    marginBottom: 24,
                  }}
                >
                  {profile.heroHeadlinePrefix}{" "}
                  <span className="font-serif-italic squiggle-accent">
                    {profile.heroHeadlineMid}
                  </span>{" "}
                  — and{" "}
                  <span className="font-serif-italic" style={{ color: "var(--accent)" }}>
                    {profile.heroHeadlineEnd}
                  </span>
                </h1>

                <p
                  style={{
                    fontSize: 16,
                    lineHeight: 1.7,
                    color: "var(--text-dim)",
                    maxWidth: 540,
                    marginBottom: 32,
                  }}
                >
                  {profile.heroSub}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
                  <a href="#runs" className="btn-solid">
                    See the work <span>→</span>
                  </a>
                  <a href="#agent" className="btn-outline font-mono" style={{ fontSize: 12 }}>
                    Ask my agent · BM25 local
                  </a>
                  <a
                    href={profile.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline font-mono"
                    style={{ fontSize: 12 }}
                  >
                    Résumé ↗
                  </a>
                </div>
              </div>

              {/* Right: Interactive Agent Graph */}
              <AgentGraphCanvas />
            </div>

            {/* Giant Editorial Name */}
            <div
              style={{
                marginTop: 56,
                paddingTop: 20,
                borderTop: "1px solid var(--border)",
                fontSize: "clamp(38px, 8.2vw, 114px)",
                fontWeight: 800,
                letterSpacing: "-0.045em",
                lineHeight: 0.92,
                color: "var(--text)",
                userSelect: "none",
              }}
            >
              UTKARSH SRIVASTAVA
            </div>
          </div>
        </section>

        {/* ── RESULTS TICKER ── */}
        <div
          style={{
            borderTop: "1px solid var(--border)",
            padding: "18px 0",
            overflow: "hidden",
            background: "var(--bg-elev)",
          }}
        >
          <div className="marquee-track">
            {[...tickerResults, ...tickerResults].map((item, idx) => (
              <div
                key={idx}
                className="font-mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 12,
                  whiteSpace: "nowrap",
                }}
              >
                <span style={{ color: "var(--text-muted)" }}>{item.label}</span>
                <span style={{ color: "var(--text)", fontWeight: 700 }}>{item.value}</span>
                <span style={{ color: "var(--accent)" }}>✳</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── 01 · THESIS ── */}
        <section id="thesis" className="section">
          <div className="container">
            <div className="section-index">
              <span className="dot" /> 01 · Thesis
            </div>
            <p
              style={{
                fontSize: "clamp(24px, 3.2vw, 40px)",
                lineHeight: 1.32,
                fontWeight: 500,
                letterSpacing: "-0.025em",
                maxWidth: 940,
              }}
            >
              {thesis}
            </p>
          </div>
        </section>

        {/* ── 02 · SELECTED RUNS (CASE FILES) ── */}
        <section id="runs" className="section">
          <div className="container">
            <div className="section-index">
              <span className="dot" /> 02 · Selected runs
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                flexWrap: "wrap",
                gap: 20,
                marginBottom: 40,
              }}
            >
              <div>
                <h2
                  style={{
                    fontSize: "clamp(30px, 4vw, 46px)",
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                  }}
                >
                  Six case files.{" "}
                  <span className="font-serif-italic" style={{ color: "var(--accent)" }}>
                    Shipped & measured.
                  </span>
                </h2>
                <p style={{ color: "var(--text-dim)", marginTop: 10, maxWidth: 560, fontSize: 15 }}>
                  Each card shows what I owned, the architecture, and the real outcome. Flip any card to inspect what’s under the hood.
                </p>
              </div>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline font-mono"
                style={{ fontSize: 12 }}
              >
                All 28 repos on GitHub ↗
              </a>
            </div>

            <div className="two-col">
              {caseStudies.map((cs) => {
                const flipped = !!flippedIds[cs.id];
                return (
                  <div
                    key={cs.id}
                    className="card"
                    style={{
                      padding: 28,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      minHeight: 330,
                    }}
                  >
                    {!flipped ? (
                      <>
                        <div>
                          <div
                            className="font-mono"
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              fontSize: 11,
                              color: "var(--text-muted)",
                              marginBottom: 14,
                            }}
                          >
                            <span>{cs.index}</span>
                            <span>{cs.category}</span>
                          </div>
                          <h3
                            style={{
                              fontSize: 24,
                              fontWeight: 700,
                              letterSpacing: "-0.025em",
                              marginBottom: 10,
                            }}
                          >
                            {cs.title}
                          </h3>
                          <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text-dim)" }}>
                            {cs.summary}
                          </p>
                        </div>

                        <div style={{ marginTop: 24 }}>
                          <div
                            style={{
                              padding: "14px 16px",
                              borderRadius: 10,
                              background: "var(--bg-elev)",
                              border: "1px solid var(--border)",
                              marginBottom: 16,
                            }}
                          >
                            <div
                              className="font-mono"
                              style={{
                                fontSize: 22,
                                fontWeight: 700,
                                color: "var(--accent)",
                              }}
                            >
                              {cs.metricValue}
                            </div>
                            <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 2 }}>
                              {cs.metricLabel}
                            </div>
                            <div
                              className="font-mono"
                              style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}
                            >
                              {cs.secondaryMetric}
                            </div>
                          </div>

                          <div
                            style={{
                              display: "flex",
                              flexWrap: "wrap",
                              gap: 6,
                              marginBottom: 18,
                            }}
                          >
                            {cs.stack.map((t) => (
                              <span key={t} className="tag">
                                {t}
                              </span>
                            ))}
                          </div>

                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <button
                              onClick={() =>
                                setFlippedIds((prev) => ({ ...prev, [cs.id]: true }))
                              }
                              className="btn-outline font-mono"
                              style={{ padding: "7px 14px", fontSize: 11 }}
                            >
                              ↺ Under the hood
                            </button>
                            <a
                              href={cs.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono"
                              style={{
                                fontSize: 12,
                                color: "var(--text)",
                                textDecoration: "none",
                              }}
                            >
                              GitHub ↗
                            </a>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <div
                            className="font-mono"
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              fontSize: 11,
                              color: "var(--accent)",
                              marginBottom: 12,
                            }}
                          >
                            <span>UNDER THE HOOD · {cs.title}</span>
                            <button
                              onClick={() =>
                                setFlippedIds((prev) => ({ ...prev, [cs.id]: false }))
                              }
                              style={{
                                background: "none",
                                border: "none",
                                color: "var(--text-dim)",
                                cursor: "pointer",
                                fontFamily: "inherit",
                                fontSize: 11,
                              }}
                            >
                              ↺ Flip back
                            </button>
                          </div>
                          <p
                            className="font-mono"
                            style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 14 }}
                          >
                            my part — {cs.ownership}
                          </p>
                          <ul
                            style={{
                              listStyle: "none",
                              display: "flex",
                              flexDirection: "column",
                              gap: 10,
                            }}
                          >
                            {cs.underTheHood.map((bullet, i) => (
                              <li
                                key={i}
                                style={{
                                  display: "flex",
                                  gap: 8,
                                  fontSize: 13,
                                  lineHeight: 1.55,
                                  color: "var(--text-dim)",
                                }}
                              >
                                <span style={{ color: "var(--accent)" }}>▹</span>
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div
                          className="font-mono"
                          style={{
                            marginTop: 20,
                            paddingTop: 12,
                            borderTop: "1px solid var(--border)",
                            fontSize: 11,
                            color: "var(--text-muted)",
                          }}
                        >
                          note: {cs.caveat}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {/* More Builds */}
            <div style={{ marginTop: 40 }}>
              <div
                className="font-mono"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                More builds & experiments
              </div>
              <div className="three-col">
                {moreBuilds.map((b) => (
                  <a
                    key={b.name}
                    href={b.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card"
                    style={{
                      padding: 20,
                      textDecoration: "none",
                      color: "inherit",
                      display: "block",
                    }}
                  >
                    <div
                      className="font-mono"
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 11,
                        color: "var(--text-muted)",
                        marginBottom: 8,
                      }}
                    >
                      <span>{b.tag}</span>
                      <span>↗</span>
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>
                      {b.name}
                    </div>
                    <p style={{ fontSize: 13, color: "var(--text-dim)", lineHeight: 1.55 }}>
                      {b.desc}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 03 · EXPERIENCE TRACE TIMELINE ── */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-index">
              <span className="dot" /> 03 · Experience
            </div>
            <div style={{ marginBottom: 32 }}>
              <div
                className="font-mono"
                style={{ fontSize: 13, color: "var(--accent)", marginBottom: 8 }}
              >
                ~/ trace --experience
              </div>
              <h2
                style={{
                  fontSize: "clamp(28px, 3.6vw, 42px)",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  marginBottom: 10,
                }}
              >
                Career rendered as{" "}
                <span className="font-serif-italic" style={{ color: "var(--accent)" }}>
                  execution spans.
                </span>
              </h2>
              <p className="font-mono" style={{ fontSize: 12, color: "var(--text-muted)" }}>
                trace_id 0x7f3a…utkarsh · 5 root spans · click a span to inspect attributes
              </p>
            </div>

            <div className="trace-grid">
              {/* Left: clickable span list */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {experienceSpans.map((sp) => {
                  const isActive = sp.id === activeSpan.id;
                  return (
                    <button
                      key={sp.id}
                      onClick={() => setActiveSpanId(sp.id)}
                      className="card"
                      style={{
                        textAlign: "left",
                        padding: "16px 18px",
                        cursor: "pointer",
                        borderColor: isActive ? sp.color : "var(--border)",
                        background: isActive ? "var(--bg-card-hover)" : "var(--bg-card)",
                        color: "var(--text)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span
                            style={{
                              width: 8,
                              height: 8,
                              borderRadius: "50%",
                              background: sp.color,
                            }}
                          />
                          <span style={{ fontWeight: 600, fontSize: 15 }}>{sp.org}</span>
                        </div>
                        <div
                          className="font-mono"
                          style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 4 }}
                        >
                          {sp.role}
                        </div>
                      </div>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: 11,
                          padding: "3px 9px",
                          borderRadius: 999,
                          border: "1px solid var(--border)",
                          color: sp.status === "active" ? "#34d399" : "var(--text-muted)",
                        }}
                      >
                        {sp.duration}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: span inspector */}
              <div className="card" style={{ padding: 26 }}>
                <div
                  className="font-mono"
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 16,
                    fontSize: 11,
                    color: "var(--text-muted)",
                    paddingBottom: 14,
                    borderBottom: "1px solid var(--border)",
                    marginBottom: 18,
                  }}
                >
                  <span>span.org = {activeSpan.org}</span>
                  <span>span.period = {activeSpan.period}</span>
                  <span>span.location = {activeSpan.location}</span>
                </div>

                <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>
                  {activeSpan.role}
                </h3>

                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    marginBottom: 22,
                  }}
                >
                  {activeSpan.highlights.map((h, i) => (
                    <li
                      key={i}
                      style={{
                        display: "flex",
                        gap: 10,
                        fontSize: 14,
                        lineHeight: 1.65,
                        color: "var(--text-dim)",
                      }}
                    >
                      <span style={{ color: activeSpan.color }}>▹</span>
                      {h}
                    </li>
                  ))}
                </ul>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {activeSpan.stack.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 04 · ASK MY AGENT (LOCAL BM25 RAG TERMINAL) ── */}
        <section id="agent" className="section">
          <div className="container">
            <div className="section-index">
              <span className="dot" /> 04 · Ask my agent
            </div>
            <h2
              style={{
                fontSize: "clamp(28px, 3.6vw, 42px)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                marginBottom: 12,
              }}
            >
              Grounded,{" "}
              <span className="font-serif-italic" style={{ color: "var(--accent)" }}>
                or silent.
              </span>
            </h2>
            <p
              className="font-mono"
              style={{
                fontSize: 12,
                color: "var(--text-muted)",
                marginBottom: 24,
                lineHeight: 1.7,
              }}
            >
              retriever ··· Okapi BM25 (k1 = 1.4, b = 0.75) ··· local in-browser ··· network: none
            </p>

            <div className="card" style={{ padding: 24 }}>
              <div
                className="font-mono"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: 12,
                  color: "var(--text-muted)",
                  paddingBottom: 14,
                  borderBottom: "1px solid var(--border)",
                  marginBottom: 16,
                }}
              >
                <span>utkarsh-agent — bm25 · local</span>
                {agentLog.length > 0 && (
                  <button
                    onClick={() => setAgentLog([])}
                    style={{
                      background: "none",
                      border: "none",
                      color: "var(--text-dim)",
                      cursor: "pointer",
                      fontFamily: "inherit",
                      fontSize: 12,
                    }}
                  >
                    clear
                  </button>
                )}
              </div>

              <div
                className="font-mono"
                style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 12 }}
              >
                › ready. ask anything about Utkarsh, or pick one:
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
                {agentPresets.map((p) => (
                  <button
                    key={p}
                    onClick={() => runAgentQuery(p)}
                    className="btn-outline font-mono"
                    style={{ padding: "6px 12px", fontSize: 11 }}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runAgentQuery(agentInput);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 14px",
                  borderRadius: 10,
                  background: "var(--bg-elev)",
                  border: "1px solid var(--border)",
                }}
              >
                <span className="font-mono" style={{ color: "var(--accent)" }}>
                  ❯
                </span>
                <input
                  value={agentInput}
                  onChange={(e) => setAgentInput(e.target.value)}
                  placeholder="e.g. what did he build with AI or iOS?"
                  className="font-mono"
                  style={{
                    flex: 1,
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "var(--text)",
                    fontSize: 13,
                  }}
                />
                <button
                  type="submit"
                  className="btn-outline font-mono"
                  style={{ padding: "6px 12px", fontSize: 11 }}
                >
                  ask ↵
                </button>
              </form>

              {agentLog.length > 0 && (
                <div
                  style={{
                    marginTop: 18,
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  }}
                >
                  {agentLog.map((entry, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: 14,
                        borderRadius: 10,
                        background: "var(--bg-elev)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <div
                        className="font-mono"
                        style={{ fontSize: 12, color: "var(--accent)", marginBottom: 6 }}
                      >
                        ❯ {entry.q}
                      </div>
                      <p style={{ fontSize: 13.5, lineHeight: 1.65, color: "var(--text-dim)" }}>
                        {entry.answer}
                      </p>
                      <div
                        className="font-mono"
                        style={{
                          marginTop: 8,
                          fontSize: 11,
                          color: "var(--text-muted)",
                        }}
                      >
                        score: {entry.score.toFixed(2)} ·{" "}
                        {entry.abstained
                          ? "abstained"
                          : `citations: [${entry.citations.join(", ")}]`}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── 05 · SIGNAL ── */}
        <section id="signal" className="section">
          <div className="container">
            <div className="section-index">
              <span className="dot" /> 05 · Signal
            </div>
            <h2
              style={{
                fontSize: "clamp(28px, 3.6vw, 42px)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                marginBottom: 28,
              }}
            >
              Scale &{" "}
              <span className="font-serif-italic" style={{ color: "var(--accent)" }}>
                proof of work.
              </span>
            </h2>

            <div style={{ display: "flex", flexDirection: "column" }}>
              {signals.map((sig) => (
                <div
                  key={sig.idx}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "56px 130px 1fr",
                    gap: 16,
                    alignItems: "center",
                    padding: "22px 0",
                    borderTop: "1px solid var(--border)",
                  }}
                >
                  <span className="font-mono" style={{ fontSize: 12, color: "var(--text-muted)" }}>
                    {sig.idx}
                  </span>
                  <span className="tag" style={{ justifySelf: "start" }}>
                    {sig.badge}
                  </span>
                  <div>
                    <div style={{ fontSize: 19, fontWeight: 600 }}>{sig.title}</div>
                    <div
                      className="font-mono"
                      style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}
                    >
                      {sig.sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 06 · TOOLBOX ── */}
        <section id="toolbox" className="section">
          <div className="container">
            <div className="section-index">
              <span className="dot" /> 06 · Toolbox
            </div>
            <div className="four-col">
              {toolbox.map((col) => (
                <div key={col.num} className="card" style={{ padding: 22 }}>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: 11,
                      color: "var(--accent)",
                      marginBottom: 14,
                      letterSpacing: "0.08em",
                    }}
                  >
                    {col.num} · {col.title}
                  </div>
                  <ul
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: 9,
                    }}
                  >
                    {col.items.map((item) => (
                      <li key={item} style={{ fontSize: 14, color: "var(--text-dim)" }}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 07 · CONTACT ── */}
        <section id="contact" className="section">
          <div className="container">
            <div className="section-index">
              <span className="dot" /> 07 · Contact
            </div>
            <h2
              style={{
                fontSize: "clamp(32px, 4.5vw, 54px)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                marginBottom: 26,
              }}
            >
              Building something ambitious?
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = `mailto:${profile.email}?subject=Hello Utkarsh&body=${encodeURIComponent(contactMsg)}`;
              }}
              style={{
                display: "flex",
                gap: 10,
                maxWidth: 580,
                marginBottom: 24,
              }}
            >
              <input
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                placeholder="Say hi — it opens directly as an email"
                style={{
                  flex: 1,
                  padding: "13px 18px",
                  borderRadius: 999,
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                  fontSize: 14,
                  outline: "none",
                }}
              />
              <button type="submit" className="btn-solid" style={{ padding: "13px 20px" }}>
                ↑
              </button>
            </form>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(profile.email);
                  setCopiedEmail(true);
                  setTimeout(() => setCopiedEmail(false), 1800);
                }}
                className="btn-outline font-mono"
                style={{ fontSize: 12 }}
              >
                {copiedEmail ? "copied!" : `${profile.email} · copy`}
              </button>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline font-mono"
                style={{ fontSize: 12 }}
              >
                GitHub ↗
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline font-mono"
                style={{ fontSize: 12 }}
              >
                LinkedIn ↗
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline font-mono"
                style={{ fontSize: 12 }}
              >
                Résumé ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "28px 0",
        }}
      >
        <div
          className="container font-mono"
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            fontSize: 11,
            color: "var(--text-muted)",
          }}
        >
          <span>© 2026 {profile.name} · Founder & AI Engineer</span>
          <span>Next.js 16 · React 19 · Local BM25 · ⌘K menu · T theme</span>
        </div>
      </footer>

      {/* ── ⌘K COMMAND PALETTE MODAL ── */}
      {cmdOpen && (
        <div
          onClick={() => setCmdOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            background: "rgba(0,0,0,0.65)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            paddingTop: "14vh",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="card"
            style={{
              width: "min(520px, 92vw)",
              padding: 16,
              boxShadow: "var(--shadow)",
            }}
          >
            <input
              autoFocus
              value={cmdQuery}
              onChange={(e) => setCmdQuery(e.target.value)}
              placeholder="Jump to section or run command..."
              className="font-mono"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 8,
                background: "var(--bg-elev)",
                border: "1px solid var(--border)",
                color: "var(--text)",
                fontSize: 13,
                outline: "none",
                marginBottom: 10,
              }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 4, maxHeight: 320, overflowY: "auto" }}>
              {cmdItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    item.action();
                    setCmdOpen(false);
                    setCmdQuery("");
                  }}
                  className="font-mono"
                  style={{
                    textAlign: "left",
                    padding: "10px 12px",
                    borderRadius: 8,
                    background: "transparent",
                    border: "none",
                    color: "var(--text-dim)",
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "var(--pill-bg)";
                    e.currentTarget.style.color = "var(--text)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "var(--text-dim)";
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
