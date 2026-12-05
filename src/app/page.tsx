"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  agentPassages,
  agentPresets,
  caseStudies,
  experienceSpans,
  moreBuilds,
  profile,
  toolbox,
  type CaseStudy,
} from "@/data/portfolio";

/* ── Local Okapi BM25 Retriever ── */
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
      answer:
        "No strong match in local knowledge base. Try asking about Codezyng, Mosaic Marketing, AI Bot Store, iOS apps, or his tech stack.",
      citations: [] as string[],
    };
  }
  return {
    abstained: false,
    answer: top.map((t) => t.text).join(" "),
    citations: top.map((t) => t.source),
  };
}

/* ── Tech Stack SVG Logo Map (zero external broken URLs) ── */
function StackIcon({ name }: { name: string }) {
  const key = name.toLowerCase();
  let color = "#38bdf8";
  let glyph = "</>";

  if (key.includes("python")) { color = "#3b82f6"; glyph = "Py"; }
  else if (key.includes("fastapi")) { color = "#10b981"; glyph = "FA"; }
  else if (key === "go" || key.startsWith("go ")) { color = "#06b6d4"; glyph = "Go"; }
  else if (key.includes("typescript")) { color = "#38bdf8"; glyph = "TS"; }
  else if (key.includes("javascript")) { color = "#facc15"; glyph = "JS"; }
  else if (key.includes("next")) { color = "#f8fafc"; glyph = "N"; }
  else if (key.includes("react")) { color = "#38bdf8"; glyph = "⚛"; }
  else if (key.includes("node")) { color = "#22c55e"; glyph = "Nd"; }
  else if (key.includes("redis")) { color = "#ef4444"; glyph = "Rd"; }
  else if (key.includes("mcp")) { color = "#a78bfa"; glyph = "MCP"; }
  else if (key.includes("swift")) { color = "#fb923c"; glyph = "Sw"; }
  else if (key.includes("flutter") || key.includes("dart")) { color = "#38bdf8"; glyph = "Fl"; }
  else if (key.includes("docker")) { color = "#0ea5e9"; glyph = "Dk"; }
  else if (key.includes("postgres")) { color = "#60a5fa"; glyph = "Pg"; }
  else if (key.includes("mongo")) { color = "#22c55e"; glyph = "Mg"; }
  else if (key.includes("java")) { color = "#f97316"; glyph = "Jv"; }
  else if (key.includes("llm") || key.includes("gpt") || key.includes("agent") || key.includes("rag") || key.includes("langchain")) {
    color = "#818cf8"; glyph = "✦";
  }

  return (
    <span
      className="font-mono"
      style={{
        width: 20,
        height: 20,
        borderRadius: 6,
        background: `${color}1f`,
        border: `1px solid ${color}55`,
        color,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 9.5,
        fontWeight: 700,
        flexShrink: 0,
      }}
    >
      {glyph}
    </span>
  );
}

/* ── High-DPI Interactive Nodal Agent Graph ── */
interface NodalNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  featured: boolean;
  fault: boolean;
  recovering: boolean;
}

function AgentNodalGraph() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nodesRef = useRef<NodalNode[]>([]);
  const hoverIdxRef = useRef<number>(-1);
  const pulseRef = useRef<number>(0);
  const [events, setEvents] = useState<string[]>([
    "● ai.router → dispatched lead-bot#04",
    "● swift.ios → 30,000+ users · 99.8% crash-free",
    "● node.api → −62% latency · 2× concurrency",
  ]);

  useEffect(() => {
    const specs = [
      { label: "ai.router", featured: true },
      { label: "rag.eval", featured: true },
      { label: "node.api", featured: true },
      { label: "swift.ios", featured: true },
      { label: "bot.worker", featured: true },
      { label: "pg.store", featured: false },
      { label: "next.ui", featured: true },
      { label: "ml.model", featured: false },
      { label: "docker.pod", featured: false },
      { label: "etl.pipe", featured: false },
    ];

    nodesRef.current = specs.map((s, i) => ({
      x: 55 + ((i * 93) % 340),
      y: 44 + ((i * 67) % 190),
      vx: ((i % 3) - 1) * 0.28 + 0.14,
      vy: (((i + 1) % 3) - 1) * 0.24 + 0.1,
      label: s.label,
      featured: s.featured,
      fault: i === 1,
      recovering: false,
    }));

    let raf = 0;
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const cssW = 460;
      const cssH = 260;
      if (canvas.width !== cssW * dpr || canvas.height !== cssH * dpr) {
        canvas.width = cssW * dpr;
        canvas.height = cssH * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      pulseRef.current += 0.015;
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const nodes = nodesRef.current;

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 34 || n.x > cssW - 64) n.vx *= -1;
        if (n.y < 24 || n.y > cssH - 24) n.vy *= -1;
      }

      // Draw edges + animated signal dot
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].x - nodes[i].x;
          const dy = nodes[j].y - nodes[i].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 155) {
            const isFaultEdge = nodes[i].fault || nodes[j].fault;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = isFaultEdge
              ? "rgba(245, 158, 11, 0.55)"
              : isLight
                ? "rgba(37, 99, 235, 0.24)"
                : "rgba(56, 189, 248, 0.28)";
            ctx.lineWidth = isFaultEdge ? 1.4 : 1;
            ctx.stroke();

            if ((i + j) % 4 === 0) {
              const t = (pulseRef.current + i * 0.2) % 1;
              const px = nodes[i].x + dx * t;
              const py = nodes[i].y + dy * t;
              ctx.beginPath();
              ctx.arc(px, py, 2, 0, Math.PI * 2);
              ctx.fillStyle = isFaultEdge ? "#f59e0b" : "#38bdf8";
              ctx.fill();
            }
          }
        }
      }

      // Draw nodes + visible labels
      nodes.forEach((n, idx) => {
        const hovered = idx === hoverIdxRef.current;
        const r = hovered ? 6.5 : n.fault ? 6 : n.featured ? 4.8 : 3.5;

        if (n.fault || hovered || n.featured) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, r + (n.fault ? 7 : 4.5), 0, Math.PI * 2);
          ctx.strokeStyle = n.fault
            ? "rgba(245, 158, 11, 0.65)"
            : n.recovering
              ? "rgba(16, 185, 129, 0.65)"
              : "rgba(59, 130, 246, 0.42)";
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = n.fault
          ? "#f59e0b"
          : n.recovering
            ? "#10b981"
            : hovered
              ? "#ffffff"
              : n.featured
                ? "#38bdf8"
                : "#3b82f6";
        ctx.fill();

        if (n.featured || hovered || n.fault) {
          ctx.font = '600 10.5px "JetBrains Mono", monospace';
          ctx.fillStyle = n.fault
            ? "#fbbf24"
            : isLight
              ? "#0f172a"
              : "rgba(248, 250, 252, 0.9)";
          ctx.fillText(n.label, n.x + 9, n.y + 3.5);
        }
      });

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 460;
    const y = ((e.clientY - rect.top) / rect.height) * 260;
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
      `● fault injected in ${target.label} → rerouting`,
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
      }, 1400);
    }, 850);
  };

  return (
    <div>
      <div
        style={{
          position: "relative",
          borderRadius: 14,
          border: "1px solid var(--border)",
          background:
            "radial-gradient(circle at 60% 35%, rgba(59,130,246,0.16), transparent 65%), var(--bg-elev)",
          overflow: "hidden",
          padding: 10,
        }}
      >
        <div
          className="font-mono"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 10.5,
            color: "var(--text-muted)",
            marginBottom: 4,
          }}
        >
          <span>LIVE · AGENT NODAL GRAPH (click any node)</span>
          <span style={{ color: "#38bdf8" }}>● active</span>
        </div>

        <canvas
          ref={canvasRef}
          onPointerMove={handleMove}
          onPointerLeave={() => (hoverIdxRef.current = -1)}
          onClick={handleClick}
          style={{ width: "100%", height: "auto", display: "block", cursor: "crosshair" }}
        />

        {/* Floating agent status pills */}
        <div
          className="font-mono"
          style={{
            position: "absolute",
            top: 38,
            right: 12,
            padding: "4px 9px",
            borderRadius: 6,
            background: "rgba(37, 99, 235, 0.92)",
            color: "#ffffff",
            fontSize: 10,
            fontWeight: 700,
            pointerEvents: "none",
          }}
        >
          ai.agent · 0.98 grounded
        </div>
        <div
          className="font-mono"
          style={{
            position: "absolute",
            bottom: 14,
            left: 12,
            padding: "4px 9px",
            borderRadius: 6,
            background: "rgba(14, 165, 233, 0.92)",
            color: "#040711",
            fontSize: 10,
            fontWeight: 700,
            pointerEvents: "none",
          }}
        >
          ship.agent · ready
        </div>
      </div>

      {/* Live event trace */}
      <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 4 }}>
        {events.map((ev, i) => (
          <div
            key={i}
            className="font-mono"
            style={{
              fontSize: 11,
              color: i === 0 ? "var(--cobalt)" : "var(--text-muted)",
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
  );
}

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [imgSrc, setImgSrc] = useState(profile.photo);
  const [consoleTab, setConsoleTab] = useState<"nodal" | "ventures" | "metrics" | "stack">("nodal");
  const [projFilter, setProjFilter] = useState<"All" | "AI & Agents" | "Full-Stack" | "Mobile">("All");
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const [activeExpId, setActiveExpId] = useState<string>(experienceSpans[0].id);
  const [copilotQuery, setCopilotQuery] = useState("");
  const [copilotHistory, setCopilotHistory] = useState<
    Array<{ q: string; a: string; citations: string[] }>
  >([]);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdSearch, setCmdSearch] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactMsg, setContactMsg] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setSelectedProject(null);
        setProfileOpen(false);
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onMouseDown);
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (projFilter === "All") return caseStudies;
    return caseStudies.filter((c) => c.filterGroup === projFilter);
  }, [projFilter]);

  const activeExp = useMemo(
    () => experienceSpans.find((s) => s.id === activeExpId) || experienceSpans[0],
    [activeExpId]
  );

  const askCopilot = (q: string) => {
    const clean = q.trim();
    if (!clean) return;
    const res = queryBM25(clean);
    if (!res) return;
    setCopilotHistory((prev) => [
      { q: clean, a: res.answer, citations: res.citations },
      ...prev,
    ]);
    setCopilotQuery("");
  };

  const commands = [
    { label: "Jump to Projects", run: () => document.getElementById("projects")?.scrollIntoView() },
    { label: "Jump to Experience", run: () => document.getElementById("experience")?.scrollIntoView() },
    { label: "Jump to Utkarsh AI Copilot", run: () => document.getElementById("copilot")?.scrollIntoView() },
    { label: "Jump to Tech Stack", run: () => document.getElementById("stack")?.scrollIntoView() },
    { label: "Jump to Contact", run: () => document.getElementById("contact")?.scrollIntoView() },
    { label: "Toggle Light / Dark Mode", run: () => setTheme((t) => (t === "dark" ? "light" : "dark")) },
    { label: `Email Utkarsh (${profile.email}) ↗`, run: () => { window.location.href = `mailto:${profile.email}`; } },
    { label: "Open GitHub (@dhecode) ↗", run: () => window.open(profile.github, "_blank") },
    { label: "Open LinkedIn ↗", run: () => window.open(profile.linkedin, "_blank") },
    { label: "View Résumé PDF ↗", run: () => window.open(profile.resume, "_blank") },
  ].filter((c) => c.label.toLowerCase().includes(cmdSearch.toLowerCase()));

  return (
    <div className="aurora-bg" style={{ minHeight: "100vh" }}>
      {/* ── Floating Glass Navbar ── */}
      <header
        style={{
          position: "sticky",
          top: 14,
          zIndex: 40,
          padding: "0 16px",
        }}
      >
        <div
          className="container bento"
          style={{
            height: 58,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 18px",
          }}
        >
          <div ref={profileMenuRef} style={{ position: "relative", display: "flex", alignItems: "center", gap: 8 }}>
            <button
              type="button"
              onClick={() => setProfileOpen((o) => !o)}
              aria-expanded={profileOpen}
              aria-label="Open profile and contact details"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "transparent",
                border: "none",
                padding: "4px 6px",
                borderRadius: 10,
                color: "var(--text)",
                fontWeight: 700,
                fontSize: 15,
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: "linear-gradient(135deg, var(--emerald), var(--cobalt))",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  fontWeight: 800,
                }}
              >
                U
              </span>
              <span>Utkarsh</span>
              <span className="chip hide-sm" style={{ padding: "2px 8px", fontSize: 10, color: "var(--cobalt)", borderColor: "rgba(56,189,248,0.3)" }}>
                @dhecode {profileOpen ? "▴" : "▾"}
              </span>
            </button>

            {profileOpen && (
              <div
                className="bento"
                style={{
                  position: "absolute",
                  top: "calc(100% + 12px)",
                  left: 0,
                  width: "min(340px, calc(100vw - 32px))",
                  padding: 16,
                  background: "var(--bg-card-solid)",
                  boxShadow: "var(--shadow)",
                  zIndex: 80,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <img
                    src={imgSrc}
                    onError={() => setImgSrc(profile.fallbackPhoto)}
                    alt={profile.name}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      objectFit: "cover",
                      border: "1px solid var(--border-strong)",
                    }}
                  />
                  <div>
                    <div style={{ fontSize: 14.5, fontWeight: 700 }}>{profile.name}</div>
                    <div className="font-mono" style={{ fontSize: 11, color: "var(--cobalt)" }}>
                      @{profile.handle} · AI &amp; Full-Stack Engineer
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    padding: "10px 12px",
                    borderRadius: 12,
                    background: "var(--bg-elev)",
                    border: "1px solid var(--border)",
                    marginBottom: 12,
                  }}
                >
                  <div className="font-mono" style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 4 }}>
                    DIRECT EMAIL
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-mono"
                      style={{
                        fontSize: 12,
                        color: "var(--emerald)",
                        textDecoration: "none",
                        fontWeight: 600,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(profile.email);
                        setCopiedEmail(true);
                        setTimeout(() => setCopiedEmail(false), 1800);
                      }}
                      className="btn-secondary font-mono"
                      style={{ padding: "4px 8px", fontSize: 10.5, flexShrink: 0 }}
                    >
                      {copiedEmail ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  <a
                    href={`mailto:${profile.email}`}
                    className="btn-primary"
                    style={{ flex: 1, justifyContent: "center", padding: "7px 10px", fontSize: 12 }}
                  >
                    Email Me ↗
                  </a>
                  <a
                    href="#top"
                    onClick={() => setProfileOpen(false)}
                    className="btn-secondary"
                    style={{ padding: "7px 10px", fontSize: 12 }}
                  >
                    Top ↑
                  </a>
                </div>
              </div>
            )}
          </div>

          <nav className="nav-desktop" style={{ fontSize: 13.5, fontWeight: 500 }}>
            {[
              ["Projects", "#projects"],
              ["Experience", "#experience"],
              ["AI Copilot", "#copilot"],
              ["Stack", "#stack"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                style={{ color: "var(--text-dim)", textDecoration: "none" }}
              >
                {label}
              </a>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              onClick={() => setCmdOpen(true)}
              className="btn-secondary font-mono hide-sm"
              style={{ padding: "6px 11px", fontSize: 11.5 }}
            >
              ⌘K
            </button>
            <button
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              className="btn-secondary"
              style={{ padding: "6px 10px", fontSize: 13 }}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hide-sm"
              style={{ padding: "7px 14px", fontSize: 12.5 }}
            >
              Résumé ↗
            </a>
            <button
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="btn-secondary nav-mobile-only"
              style={{ padding: "6px 11px", fontSize: 15 }}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Responsive Drawer */}
        {mobileMenuOpen && (
          <div
            className="container bento nav-mobile-only nav-mobile-drawer"
            style={{
              marginTop: 8,
              padding: 16,
              flexDirection: "column",
              alignItems: "stretch",
              gap: 10,
              background: "var(--bg-card-solid)",
              width: "100%",
            }}
          >
            {[
              ["Projects", "#projects"],
              ["Experience", "#experience"],
              ["AI Copilot", "#copilot"],
              ["Stack", "#stack"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  padding: "10px 12px",
                  borderRadius: 10,
                  color: "var(--text)",
                  textDecoration: "none",
                  fontSize: 14,
                  fontWeight: 600,
                  background: "var(--pill-bg)",
                }}
              >
                {label}
              </a>
            ))}
            <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCmdOpen(true);
                }}
                className="btn-secondary font-mono"
                style={{ flex: 1, justifyContent: "center", fontSize: 12 }}
              >
                Menu ⌘K
              </button>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ flex: 1, justifyContent: "center", fontSize: 13, whiteSpace: "nowrap" }}
              >
                Résumé ↗
              </a>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="btn-secondary font-mono"
              style={{ justifyContent: "center", fontSize: 12, color: "var(--emerald)" }}
            >
              ✉ {profile.email}
            </a>
          </div>
        )}
      </header>

      <main id="top">
        {/* ── HERO SECTION ── */}
        <section style={{ paddingTop: 64, paddingBottom: 48 }}>
          <div className="container">
            <div className="hero-split">
              {/* Left: Founder Identity + Pitch */}
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "6px 14px 6px 6px",
                    borderRadius: 999,
                    border: "1px solid var(--border)",
                    background: "var(--bg-card)",
                    marginBottom: 24,
                  }}
                >
                  <img
                    src={imgSrc}
                    onError={() => setImgSrc(profile.fallbackPhoto)}
                    alt={profile.name}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "2px solid var(--emerald)",
                    }}
                  />
                  <span className="live-dot" />
                  <span className="font-mono" style={{ fontSize: 11.5, color: "var(--text-dim)" }}>
                    AI & Full-Stack Engineer · Available for Hire & Clients
                  </span>
                </div>

                <h1
                  style={{
                    fontSize: "clamp(38px, 5vw, 62px)",
                    fontWeight: 800,
                    lineHeight: 1.06,
                    letterSpacing: "-0.035em",
                    marginBottom: 20,
                  }}
                >
                  Shipping <span className="grad-emerald">AI Products</span> from Zero to Production Scale.
                </h1>

                <p
                  style={{
                    fontSize: 16.5,
                    lineHeight: 1.7,
                    color: "var(--text-dim)",
                    maxWidth: 560,
                    marginBottom: 28,
                  }}
                >
                  I’m <strong>Utkarsh Srivastava</strong> — an AI & Full-Stack Software Engineer. From autonomous LLM agents and high-throughput APIs to 30,000+ user mobile apps, I help teams and clients ship production products fast.
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                  <a href="#projects" className="btn-primary">
                    Explore Shipped Work →
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    GitHub (30 Repos) ↗
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>

              {/* Right: Interactive Founder Portrait + Live Command Console */}
              <div className="bento" style={{ padding: 22 }}>
                {/* Header with Portrait */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    paddingBottom: 18,
                    borderBottom: "1px solid var(--border)",
                    marginBottom: 16,
                  }}
                >
                  <img
                    src={imgSrc}
                    onError={() => setImgSrc(profile.fallbackPhoto)}
                    alt={profile.name}
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 16,
                      objectFit: "cover",
                      border: "1px solid var(--border-strong)",
                    }}
                  />
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 700 }}>{profile.name}</div>
                    <div className="font-mono" style={{ fontSize: 11.5, color: "var(--emerald)", marginTop: 2 }}>
                      AI Engineer @ Veynox · Full-Stack & iOS
                    </div>
                    <div className="font-mono" style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>
                      prev. Mosaic Marketing · Codezyng
                    </div>
                  </div>
                </div>

                {/* Interactive Console Tabs */}
                <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
                  {(
                    [
                      ["nodal", "Nodal Graph"],
                      ["ventures", "Active Focus"],
                      ["metrics", "Proven Impact"],
                      ["stack", "Core Stack"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      onClick={() => setConsoleTab(id)}
                      className="font-mono"
                      style={{
                        flex: 1,
                        padding: "8px 10px",
                        borderRadius: 10,
                        border: "1px solid",
                        borderColor: consoleTab === id ? "var(--emerald)" : "var(--border)",
                        background:
                          consoleTab === id ? "rgba(59,130,246,0.15)" : "var(--pill-bg)",
                        color: consoleTab === id ? "var(--emerald)" : "var(--text-dim)",
                        fontSize: 11,
                        fontWeight: 600,
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {consoleTab === "nodal" && <AgentNodalGraph />}

                {consoleTab === "ventures" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {[
                      {
                        title: "Veynox · AI & Automation",
                        desc: "AI Engineer building intelligent sales & agent systems",
                        badge: "Current",
                      },
                      {
                        title: "AgentForge HITL & AI Ops",
                        desc: "FastAPI + Next.js agent control planes, evals & PII guardrails",
                        badge: "AI Systems",
                      },
                      {
                        title: "BotForge · AI Bot Store",
                        desc: "Live AI automation marketplace (botforge-alpha.vercel.app)",
                        badge: "Live App",
                      },
                    ].map((v) => (
                      <div
                        key={v.title}
                        style={{
                          padding: "12px 14px",
                          borderRadius: 12,
                          background: "var(--bg-elev)",
                          border: "1px solid var(--border)",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: 12,
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 13.5, fontWeight: 600 }}>{v.title}</div>
                          <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 2 }}>
                            {v.desc}
                          </div>
                        </div>
                        <span className="chip" style={{ flexShrink: 0 }}>
                          {v.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {consoleTab === "metrics" && (
                  <div className="bento-2" style={{ gap: 10 }}>
                    {[
                      { val: "30,000+", lbl: "Mobile App Users" },
                      { val: "−62%", lbl: "API Latency Cut" },
                      { val: "200+", lbl: "Live Stock Tickers" },
                      { val: "+45%", lbl: "UI Speed Gain" },
                    ].map((m) => (
                      <div
                        key={m.lbl}
                        style={{
                          padding: 14,
                          borderRadius: 12,
                          background: "var(--bg-elev)",
                          border: "1px solid var(--border)",
                        }}
                      >
                        <div
                          className="font-mono"
                          style={{ fontSize: 22, fontWeight: 700, color: "var(--emerald)" }}
                        >
                          {m.val}
                        </div>
                        <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 4 }}>
                          {m.lbl}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {consoleTab === "stack" && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {[
                      "Python",
                      "FastAPI",
                      "Go",
                      "TypeScript",
                      "Next.js",
                      "React",
                      "Node.js",
                      "LLMs & Agents",
                      "MCP",
                      "Redis",
                      "PostgreSQL",
                      "Docker",
                    ].map((s) => (
                      <span key={s} className="chip" style={{ padding: "6px 10px 6px 6px" }}>
                        <StackIcon name={s} />
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* ── BENTO IMPACT STRIP ── */}
            <div className="bento-4" style={{ marginTop: 36 }}>
              {[
                { num: "30,000+", label: "Production Mobile Users", sub: "iOS & Flutter Mobile Apps" },
                { num: "−62%", label: "API Response Time", sub: "Node.js + MongoDB @ Mosaic" },
                { num: "200+", label: "Real-Time Stock Streams", sub: "+35% engagement fintech app" },
                { num: "30", label: "Public GitHub Repos", sub: "AI, Go, Full-Stack & Native iOS" },
              ].map((stat) => (
                <div key={stat.label} className="bento" style={{ padding: "20px 22px", borderTop: "2px solid rgba(59,130,246,0.35)" }}>
                  <div
                    className="font-mono grad-emerald"
                    style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}
                  >
                    {stat.num}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{stat.label}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>
                    {stat.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── KINETIC SIGNAL TICKER ── */}
        <div
          style={{
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
            padding: "14px 0",
            overflow: "hidden",
            background: "var(--bg-elev)",
          }}
        >
          <div className="marquee-track font-mono" style={{ fontSize: 12 }}>
            {[
              "AI AGENTS & MULTI-STEP PIPELINES",
              "30,000+ PRODUCTION USERS",
              "−62% API LATENCY",
              "NEXT.JS · REACT · TYPESCRIPT",
              "NATIVE IOS · SWIFT · FLUTTER",
              "POSTGRESQL · MONGODB · DOCKER",
              "AI AGENTS & MULTI-STEP PIPELINES",
              "30,000+ PRODUCTION USERS",
              "−62% API LATENCY",
              "NEXT.JS · REACT · TYPESCRIPT",
              "NATIVE IOS · SWIFT · FLUTTER",
              "POSTGRESQL · MONGODB · DOCKER",
            ].map((item, i) => (
              <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 14, color: "var(--text-dim)", whiteSpace: "nowrap" }}>
                <span style={{ color: "var(--emerald)" }}>◆</span>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* ── PROJECTS SHOWCASE + ARCHITECTURE DRAWER ── */}
        <section id="projects" className="section">
          <div className="container">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                flexWrap: "wrap",
                gap: 18,
                marginBottom: 28,
              }}
            >
              <div>
                <div className="font-mono" style={{ fontSize: 12, color: "var(--emerald)", marginBottom: 8 }}>
                  SELECTED PRODUCTS & SYSTEMS
                </div>
                <h2 style={{ fontSize: "clamp(28px, 3.6vw, 42px)", fontWeight: 800, letterSpacing: "-0.03em" }}>
                  Built to ship. Engineered to scale.
                </h2>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {(["All", "AI & Agents", "Full-Stack", "Mobile"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setProjFilter(tab)}
                    className="font-mono"
                    style={{
                      padding: "8px 14px",
                      borderRadius: 10,
                      border: "1px solid",
                      borderColor: projFilter === tab ? "var(--emerald)" : "var(--border)",
                      background:
                        projFilter === tab ? "rgba(59,130,246,0.15)" : "var(--bg-card)",
                      color: projFilter === tab ? "var(--emerald)" : "var(--text-dim)",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="bento-3">
              {filteredProjects.map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => setSelectedProject(proj)}
                  className="bento bento-interactive"
                  style={{
                    padding: 24,
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 285,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 14,
                      }}
                    >
                      <span className="chip">{proj.category}</span>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {proj.live && (
                          <a
                            href={proj.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="chip"
                            style={{
                              fontSize: 10.5,
                              color: "var(--cobalt)",
                              borderColor: "rgba(56,189,248,0.4)",
                              textDecoration: "none",
                            }}
                          >
                            Live ↗
                          </a>
                        )}
                        <span className="font-mono" style={{ fontSize: 11, color: "var(--emerald)" }}>
                          Inspect →
                        </span>
                      </div>
                    </div>
                    <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 8 }}>{proj.title}</h3>
                    <p style={{ fontSize: 13.5, lineHeight: 1.6, color: "var(--text-dim)" }}>
                      {proj.summary}
                    </p>
                  </div>

                  <div style={{ marginTop: 20 }}>
                    <div
                      className="font-mono"
                      style={{
                        fontSize: 12,
                        color: "var(--text)",
                        marginBottom: 12,
                        padding: "8px 12px",
                        borderRadius: 10,
                        background: "var(--bg-elev)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <strong style={{ color: "var(--emerald)" }}>{proj.metricValue}</strong> ·{" "}
                      {proj.metricLabel}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                      {proj.stack.slice(0, 4).map((t) => (
                        <span key={t} className="chip" style={{ fontSize: 10.5 }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Experiments Row */}
            <div style={{ marginTop: 28 }}>
              <div className="font-mono" style={{ fontSize: 11.5, color: "var(--text-muted)", marginBottom: 12 }}>
                MORE OPEN-SOURCE & HACKATHON BUILDS
              </div>
              <div className="bento-3">
                {moreBuilds.map((b) => (
                  <a
                    key={b.name}
                    href={b.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bento bento-interactive"
                    style={{
                      padding: 18,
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
                        color: "var(--emerald)",
                        marginBottom: 6,
                      }}
                    >
                      <span>{b.tag}</span>
                      <span>↗</span>
                    </div>
                    <div style={{ fontSize: 15.5, fontWeight: 700, marginBottom: 4 }}>{b.name}</div>
                    <p style={{ fontSize: 12.5, color: "var(--text-dim)", lineHeight: 1.55 }}>
                      {b.desc}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE & EDUCATION ── */}
        <section id="experience" className="section">
          <div className="container">
            <div className="font-mono" style={{ fontSize: 12, color: "var(--emerald)", marginBottom: 8 }}>
              CAREER & EXECUTION
            </div>
            <h2
              style={{
                fontSize: "clamp(28px, 3.6vw, 42px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                marginBottom: 28,
              }}
            >
              Where I’ve shipped impact.
            </h2>

            <div className="exp-split">
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {experienceSpans.map((sp) => {
                  const active = sp.id === activeExp.id;
                  return (
                    <button
                      key={sp.id}
                      onClick={() => setActiveExpId(sp.id)}
                      className="bento"
                      style={{
                        textAlign: "left",
                        padding: "16px 18px",
                        cursor: "pointer",
                        color: "var(--text)",
                        borderColor: active ? "var(--emerald)" : "var(--border)",
                        background: active ? "var(--bg-card-hover)" : "var(--bg-card)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 15.5 }}>{sp.org}</div>
                        <div style={{ fontSize: 12.5, color: "var(--text-dim)", marginTop: 3 }}>
                          {sp.role}
                        </div>
                      </div>
                      <span className="chip">{sp.period}</span>
                    </button>
                  );
                })}
              </div>

              <div className="bento" style={{ padding: 28 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 10,
                    marginBottom: 14,
                  }}
                >
                  <div>
                    <div className="font-mono" style={{ fontSize: 12, color: "var(--emerald)" }}>
                      {activeExp.org} · {activeExp.location}
                    </div>
                    <h3 style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>{activeExp.role}</h3>
                  </div>
                  <span className="chip">{activeExp.period}</span>
                </div>

                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    marginBottom: 22,
                  }}
                >
                  {activeExp.highlights.map((h, i) => (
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
                      <span style={{ color: "var(--emerald)", fontWeight: 700 }}>✓</span>
                      {h}
                    </li>
                  ))}
                </ul>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {activeExp.stack.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── UTKARSH AI COPILOT ── */}
        <section id="copilot" className="section">
          <div className="container">
            <div className="bento" style={{ padding: 28 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 12,
                  marginBottom: 18,
                }}
              >
                <div>
                  <div className="font-mono" style={{ fontSize: 11.5, color: "var(--emerald)" }}>
                    INSTANT KNOWLEDGE RETRIEVER · OKAPI BM25
                  </div>
                  <h2 style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>
                    Ask Utkarsh AI
                  </h2>
                </div>
                <span className="chip">Zero network · Cited answers</span>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                {agentPresets.map((p) => (
                  <button
                    key={p}
                    onClick={() => askCopilot(p)}
                    className="btn-secondary"
                    style={{ padding: "7px 12px", fontSize: 12 }}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  askCopilot(copilotQuery);
                }}
                style={{ display: "flex", gap: 10 }}
              >
                <input
                  value={copilotQuery}
                  onChange={(e) => setCopilotQuery(e.target.value)}
                  placeholder="Ask about Utkarsh's AI projects, Mosaic APIs, Codezyng iOS apps, or stack..."
                  style={{
                    flex: 1,
                    padding: "12px 16px",
                    borderRadius: 12,
                    background: "var(--bg-elev)",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                    fontSize: 14,
                    outline: "none",
                  }}
                />
                <button type="submit" className="btn-primary">
                  Ask →
                </button>
              </form>

              {copilotHistory.length > 0 && (
                <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 12 }}>
                  {copilotHistory.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: 16,
                        borderRadius: 12,
                        background: "var(--bg-elev)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <div style={{ fontSize: 13, fontWeight: 700, color: "var(--emerald)", marginBottom: 6 }}>
                        Q: {item.q}
                      </div>
                      <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text-dim)" }}>
                        {item.a}
                      </p>
                      {item.citations.length > 0 && (
                        <div className="font-mono" style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 8 }}>
                          sources: {item.citations.join(" · ")}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── TECH STACK ── */}
        <section id="stack" className="section">
          <div className="container">
            <div className="font-mono" style={{ fontSize: 12, color: "var(--emerald)", marginBottom: 8 }}>
              TECHNICAL ARSENAL
            </div>
            <h2
              style={{
                fontSize: "clamp(28px, 3.6vw, 42px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                marginBottom: 24,
              }}
            >
              End-to-end engineering stack.
            </h2>

            <div className="bento-4">
              {toolbox.map((group) => (
                <div key={group.title} className="bento" style={{ padding: 22 }}>
                  <div className="font-mono" style={{ fontSize: 12, color: "var(--emerald)", fontWeight: 700, marginBottom: 14 }}>
                    {group.title}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {group.items.map((item) => (
                      <span key={item} className="chip" style={{ padding: "6px 10px 6px 6px" }}>
                        <StackIcon name={item} />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="section">
          <div className="container">
            <div className="bento" style={{ padding: "36px 32px" }}>
              <div className="bento-2" style={{ alignItems: "center" }}>
                <div>
                  <div className="font-mono" style={{ fontSize: 12, color: "var(--emerald)", marginBottom: 8 }}>
                    LET’S BUILD TOGETHER
                  </div>
                  <h2 style={{ fontSize: "clamp(28px, 3.6vw, 42px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 12 }}>
                    Have an ambitious AI product or role in mind?
                  </h2>
                  <p style={{ fontSize: 15, color: "var(--text-dim)", lineHeight: 1.65, marginBottom: 20 }}>
                    I’m always open to founding-engineer roles, AI product collaborations, and high-velocity teams.
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(profile.email);
                        setCopiedEmail(true);
                        setTimeout(() => setCopiedEmail(false), 1800);
                      }}
                      className="btn-secondary font-mono"
                      style={{ fontSize: 12 }}
                    >
                      {copiedEmail ? "Copied!" : `${profile.email} (Copy)`}
                    </button>
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                      GitHub ↗
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                      LinkedIn ↗
                    </a>
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    window.location.href = `mailto:${profile.email}?subject=Hello Utkarsh&body=${encodeURIComponent(contactMsg)}`;
                  }}
                  style={{ display: "flex", flexDirection: "column", gap: 12 }}
                >
                  <textarea
                    rows={4}
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    placeholder="Write a quick note — opens directly in your email client..."
                    style={{
                      padding: 14,
                      borderRadius: 12,
                      background: "var(--bg-elev)",
                      border: "1px solid var(--border)",
                      color: "var(--text)",
                      fontSize: 14,
                      outline: "none",
                      resize: "vertical",
                    }}
                  />
                  <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
                    Send Message →
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid var(--border)", padding: "28px 0" }}>
        <div
          className="container font-mono"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            fontSize: 11.5,
            color: "var(--text-muted)",
          }}
        >
          <span>© 2026 Utkarsh Srivastava (@dhecode) · AI &amp; Full-Stack Engineer</span>
          <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <a
              href={`mailto:${profile.email}`}
              style={{ color: "var(--emerald)", textDecoration: "none", fontWeight: 600 }}
            >
              {profile.email}
            </a>
            <span>Press ⌘K for quick navigation</span>
          </div>
        </div>
      </footer>

      {/* ── PROJECT ARCHITECTURE MODAL ── */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(0,0,0,0.7)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bento"
            style={{
              width: "min(620px, 94vw)",
              padding: 28,
              background: "var(--bg-card-solid)",
              boxShadow: "var(--shadow)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span className="chip">{selectedProject.category}</span>
              <button
                onClick={() => setSelectedProject(null)}
                className="btn-secondary"
                style={{ padding: "4px 10px", fontSize: 12 }}
              >
                ✕
              </button>
            </div>
            <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>{selectedProject.title}</h3>
            <p style={{ fontSize: 14.5, color: "var(--text-dim)", lineHeight: 1.65, marginBottom: 16 }}>
              {selectedProject.summary}
            </p>
            <div className="font-mono" style={{ fontSize: 12, color: "var(--emerald)", marginBottom: 14 }}>
              Ownership: {selectedProject.ownership}
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
              {selectedProject.underTheHood.map((b, i) => (
                <li key={i} style={{ display: "flex", gap: 8, fontSize: 13.5, color: "var(--text-dim)" }}>
                  <span style={{ color: "var(--emerald)" }}>▹</span>
                  {b}
                </li>
              ))}
            </ul>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {selectedProject.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ padding: "9px 14px", fontSize: 13 }}
                  >
                    Live Demo ↗
                  </a>
                )}
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: "9px 16px", fontSize: 13 }}
                >
                  View on GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── ⌘K COMMAND PALETTE ── */}
      {cmdOpen && (
        <div
          onClick={() => setCmdOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 120,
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
            className="bento"
            style={{ width: "min(500px, 92vw)", padding: 16, background: "var(--bg-card-solid)" }}
          >
            <input
              autoFocus
              value={cmdSearch}
              onChange={(e) => setCmdSearch(e.target.value)}
              placeholder="Type a command or section..."
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 10,
                background: "var(--bg-elev)",
                border: "1px solid var(--border)",
                color: "var(--text)",
                fontSize: 13.5,
                outline: "none",
                marginBottom: 10,
              }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {commands.map((c) => (
                <button
                  key={c.label}
                  onClick={() => {
                    c.run();
                    setCmdOpen(false);
                    setCmdSearch("");
                  }}
                  style={{
                    textAlign: "left",
                    padding: "10px 12px",
                    borderRadius: 8,
                    background: "transparent",
                    border: "none",
                    color: "var(--text-dim)",
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
