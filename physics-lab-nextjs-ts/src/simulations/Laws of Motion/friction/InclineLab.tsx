"use client";
import React, { useMemo, useState } from "react";

// Limiting Friction Interactive Lab
// Single-file React component with Tailwind styling (no external deps required)
// Topics covered:
// 1) Inclined plane: limiting friction & "just moving" conditions
//    F_up = m g sinθ + μ m g cosθ
//    F_down = m g sinθ − μ m g cosθ
// 2) Curved surface (rough circular arc) quick helper: tanθ_max = μ
// 3) Block on vertical wall: friction balances weight; P_min = mg / μ

export default function LimitingFrictionLab() {
  const [tab, setTab] = useState("incline");

  return (
    <div style={{ width: "100%", maxWidth: "1200px", margin: "0 auto", padding: "16px 32px" }}>
      <header style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "32px", fontWeight: "bold", letterSpacing: "-0.02em", marginBottom: "8px" }}>Limiting Friction — Interactive Lab</h1>
        <p style={{ fontSize: "14px", color: "#6b7280", marginTop: "8px" }}>
          Explore "just moving" conditions, limiting friction, and classic problem patterns you'll see in 20+ questions.
        </p>
      </header>

      <nav style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
        <TabButton label="Inclined Plane" active={tab === "incline"} onClick={() => setTab("incline")} />
        <TabButton label="Curved Surface (tanθ = μ)" active={tab === "curved"} onClick={() => setTab("curved")} />
        <TabButton label="Block on Wall" active={tab === "wall"} onClick={() => setTab("wall")} />
      </nav>

      {tab === "incline" && <InclinePanel />}
      {tab === "curved" && <CurvedPanel />}
      {tab === "wall" && <WallPanel />}

      <footer style={{ marginTop: "32px", fontSize: "12px", color: "#6b7280" }}>
        Tip: Drag sliders slowly and watch the status badges flip between <em>Stick</em>, <em>Just Up</em>, and <em>Just Down</em>.
      </footer>
    </div>
  );
}

function TabButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "8px 12px",
        borderRadius: "20px",
        fontSize: "14px",
        fontWeight: "500",
        border: "1px solid",
        cursor: "pointer",
        background: active ? "#000" : "#fff",
        color: active ? "#fff" : "#111",
        borderColor: active ? "#000" : "#e5e7eb",
      }}
    >
      {label}
    </button>
  );
}

// =============== Panel 1: Inclined Plane =================
function InclinePanel() {
  const [m, setM] = useState(5); // kg
  const [mu, setMu] = useState(0.25);
  const [theta, setTheta] = useState(25); // degrees
  const [g, setG] = useState(9.8);
  const [F, setF] = useState(10); // N (magnitude)
  const [dir, setDir] = useState<"up" | "down">("up"); // direction of applied force along plane

  const res = useMemo(() => {
    const th = (theta * Math.PI) / 180;
    const mg = m * g;
    const mgsin = mg * Math.sin(th); // +: downslope
    const mgcos = mg * Math.cos(th);
    const N = mgcos;
    const fmax = mu * N; // limiting friction magnitude

    // Applied force along plane: positive when downslope
    const F_along = dir === "down" ? Math.max(F, 0) : -Math.max(F, 0);

    // Net tendency along plane without friction = mgsin + F_along
    const T = mgsin + F_along;

    // If |required friction| ≤ fmax => stick (static)
    const f_req = -T; // friction needed to block motion
    const canStick = Math.abs(f_req) <= fmax + 1e-9;

    let state: "stick" | "just_up" | "just_down" | "slide_up" | "slide_down";
    if (canStick) {
      state = "stick";
    } else {
      // Sliding direction matches sign of T (downslope positive)
      state = T > 0 ? "slide_down" : "slide_up";
    }

    // Classic thresholds for an UPWARD applied force (up the plane)
    const F_up_required = mgsin + fmax; // to just move up (applied up-slope)
    const F_down_required = mgsin - fmax; // to just move down (applied up-slope)

    // If the user is applying UP the plane, check for 'just' conditions relative to F
    let badge: string | null = null;
    if (dir === "up") {
      const eps = 1e-6;
      if (Math.abs(F - F_up_required) < 0.02 * (F_up_required + 1))
        badge = "Just Moving Up: F = mgsinθ + μmgcosθ";
      else if (Math.abs(F - F_down_required) < 0.02 * (Math.abs(F_down_required) + 1))
        badge = "Just Moving Down: F = mgsinθ − μmgcosθ";
    }

    // Human-friendly messages
    const status = (() => {
      if (badge) return badge;
      switch (state) {
        case "stick":
          return "Stick (Static): friction is within its limit and prevents motion";
        case "slide_up":
          return "Slides Up the plane (kinetic friction acts down the plane)";
        case "slide_down":
          return "Slides Down the plane (kinetic friction acts up the plane)";
        default:
          return "—";
      }
    })();

    // Determine actual friction direction when sticking
    const friction_dir: "up" | "down" = canStick ? (f_req > 0 ? "up" : "down") : state === "slide_down" ? "up" : "down";

    return {
      th,
      mg,
      mgsin,
      mgcos,
      N,
      fmax,
      F_along,
      canStick,
      state,
      status,
      friction_dir,
      F_up_required,
      F_down_required,
    };
  }, [m, mu, theta, g, F, dir]);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
      {/* Left: Controls & Numbers */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Card title="Controls">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", alignItems: "end" }}>
            <SimpleSlider label="Mass m (kg)" value={m} min={0.5} max={50} step={0.5} onChange={setM} />
            <SimpleSlider label="μ (coefficient of friction)" value={mu} min={0} max={1} step={0.01} onChange={setMu} />
            <SimpleSlider label="θ (degrees)" value={theta} min={0} max={60} step={1} onChange={setTheta} />
            <SimpleSlider label="g (m/s²)" value={g} min={9.0} max={10.0} step={0.01} onChange={setG} />
            <SimpleSlider label="Applied Force F (N)" value={F} min={0} max={200} step={0.5} onChange={setF} />
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ fontSize: "12px", fontWeight: "600", color: "#6b7280" }}>F Direction</span>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <DirRadio id="up" label="Up the plane" checked={dir === "up"} onChange={() => setDir("up")} />
                <DirRadio id="down" label="Down the plane" checked={dir === "down"} onChange={() => setDir("down")} />
              </div>
            </div>
          </div>
        </Card>

        <Card title="Key Quantities & Formulas">
          <NumberRow label="mgsinθ (downslope)" value={res.mgsin} unit="N" />
          <NumberRow label="mgcosθ" value={res.mgcos} unit="N" />
          <NumberRow label="Normal N" value={res.N} unit="N" />
          <NumberRow label="Limiting friction μN" value={res.fmax} unit="N" />
          <hr style={{ margin: "8px 0" }} />
          <NumberRow label="F (applied magnitude)" value={F} unit="N" />
          <NumberRow label="F along plane (sign: +↓ , −↑)" value={res.F_along} unit="N" />
          <BadgeBar status={res.status} />
          <div style={{ fontSize: "12px", color: "#6b7280", marginTop: "8px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <p>
              To <b>just move up</b> (F applied <i>up</i> the plane): <b>F = mgsinθ + μmgcosθ</b>
            </p>
            <p>
              To <b>just move down</b> (F applied <i>up</i> the plane): <b>F = mgsinθ − μmgcosθ</b>
            </p>
            <p>
              With <b>no external force</b> (F = 0), the block starts sliding down when <b>tanθ &gt; μ</b>.
            </p>
          </div>
        </Card>

        <Card title="Quick Insights">
          <ul style={{ listStyleType: "disc", paddingLeft: "20px", fontSize: "14px", color: "#374151", display: "flex", flexDirection: "column", gap: "8px" }}>
            <li>
              <b>Friction direction</b> always opposes impending/actual motion. In static stick, its <b>magnitude ≤ μN</b> and adjusts to fit.
            </li>
            <li>
              At the thresholds above, <b>friction = μN</b> (limiting), and we say the block is <i>just</i> about to move.
            </li>
            <li>
              If you set <b>dir = Down</b> (pushing down the plane), watch how the status flips sooner to <i>slide down</i>.
            </li>
          </ul>
        </Card>
      </div>

      {/* Right: Visualization */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Card title="Inclined Plane Visualization">
          <InclineViz theta={theta} mu={mu} state={res.state} frictionDir={res.friction_dir} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "16px" }}>
            <MiniFormula title="Just Up" expr="F = m g sin θ + μ m g cos θ" value={res.F_up_required} />
            <MiniFormula title="Just Down" expr="F = m g sin θ − μ m g cos θ" value={res.F_down_required} />
          </div>
        </Card>

        <Card title="Common Question Pattern (How to recognize)">
          <ul style={{ listStyleType: "decimal", paddingLeft: "20px", fontSize: "14px", color: "#374151", display: "flex", flexDirection: "column", gap: "8px" }}>
            <li>
              "Block of mass m on rough incline (θ, μ). Find F (along plane, up) to <b>just move up/down</b>." — use the boxed formulas.
            </li>
            <li>
              "No external force: will it slide?" — check <b>tanθ vs μ</b>.
            </li>
            <li>
              "Direction of friction?" — oppose the <i>tendency</i>: evaluate sign of (mgsinθ ± F) first.
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

function InclineViz({ theta, mu, state, frictionDir }: { theta: number; mu: number; state: string; frictionDir: "up" | "down" }) {
  // Draw a simple SVG inclined plane and a block with arrows
  const width = 520;
  const height = 280;
  const pad = 24;
  const th = (theta * Math.PI) / 180;

  // Base line for incline
  const len = width - 2 * pad;
  const x1 = pad;
  const y1 = height - pad;
  const x2 = x1 + len * Math.cos(th);
  const y2 = y1 - len * Math.sin(th);

  // Block center roughly at 40% along the plane
  const t = 0.4;
  const bx = x1 + t * (x2 - x1);
  const by = y1 + t * (y2 - y1);

  // Vector along plane (unit)
  const ux = Math.cos(th);
  const uy = -Math.sin(th);
  // Unit normal (perpendicular, upward from plane)
  const nx = Math.sin(th);
  const ny = Math.cos(th);

  const blockW = 60;
  const blockH = 40;
  // Block corners axis-aligned to plane using a simple transform (approx rectangle on slope)
  const pts = [
    { x: -blockW / 2, y: -blockH / 2 },
    { x: blockW / 2, y: -blockH / 2 },
    { x: blockW / 2, y: blockH / 2 },
    { x: -blockW / 2, y: blockH / 2 },
  ].map((p) => ({ x: bx + p.x * ux - p.y * nx, y: by + p.x * uy - p.y * ny }));

  const stateColor = state.includes("down") ? "#ef4444" : state.includes("up") ? "#3b82f6" : "#22c55e";

  function Arrow({ from, to, label }: any) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const L = Math.hypot(dx, dy) || 1;
    const hx = to.x - (dx / L) * 10;
    const hy = to.y - (dy / L) * 10;
    return (
      <g>
        <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={stateColor} strokeWidth={3} />
        <polygon points={`${to.x},${to.y} ${hx - dy * 0.2},${hy + dx * 0.2} ${hx + dy * 0.2},${hy - dx * 0.2}`} fill={stateColor} />
        {label && (
          <text x={(from.x + to.x) / 2} y={(from.y + to.y) / 2 - 6} fontSize={10} textAnchor="middle" fill="#111">
            {label}
          </text>
        )}
      </g>
    );
  }

  // Draw a small friction arrow on the top face of block indicating direction
  const frDir = frictionDir === "up" ? 1 : -1; // along plane
  const frFrom = { x: bx, y: by };
  const frTo = { x: bx + frDir * ux * 40, y: by + frDir * uy * 40 };

  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", height: "auto", borderRadius: "12px", border: "1px solid #e5e7eb", background: "#fff" }}>
      {/* Ground */}
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#eef2ff" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={width} height={height} fill="url(#grad)" />

      {/* Incline */}
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0f172a" strokeWidth={6} />

      {/* Block */}
      <polygon points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill="#fff" stroke="#0f172a" strokeWidth={2} />

      {/* Friction arrow on block top */}
      <Arrow from={frFrom} to={frTo} label={`friction (${frictionDir})`} />

      {/* Angle indicator */}
      <AngleGlyph cx={x1} cy={y1} th={th} />

      {/* Legend */}
      <g transform={`translate(${width - 150}, ${20})`}>
        <rect width={130} height={64} rx={10} ry={10} fill="#ffffffcc" stroke="#e5e7eb" />
        <text x={65} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill="#111">
          Status
        </text>
        <text x={65} y={40} textAnchor="middle" fontSize={12} fill="#111">
          {state.replace("_", " ")}
        </text>
        <text x={65} y={56} textAnchor="middle" fontSize={11} fill="#6b7280">
          μ = {mu.toFixed(2)}
        </text>
      </g>
    </svg>
  );
}

function AngleGlyph({ cx, cy, th }: { cx: number; cy: number; th: number }) {
  const r = 38;
  const xA = cx + r * Math.cos(0);
  const yA = cy + r * Math.sin(0);
  const xB = cx + r * Math.cos(-th);
  const yB = cy + r * Math.sin(-th);
  const largeArc = 0;
  return (
    <g>
      <path d={`M ${xA} ${yA} A ${r} ${r} 0 ${largeArc} 1 ${xB} ${yB}`} fill="none" stroke="#111827" strokeWidth={2} />
      <text x={cx + r + 12} y={cy - 6} fontSize={11} fill="#111">
        θ
      </text>
    </g>
  );
}

function MiniFormula({ title, expr, value }: { title: string; expr: string; value: number }) {
  return (
    <div style={{ borderRadius: "12px", border: "1px solid #e5e7eb", padding: "12px", background: "#fff" }}>
      <div style={{ fontSize: "12px", fontWeight: "600", color: "#6b7280", marginBottom: "4px" }}>{title}</div>
      <div style={{ fontSize: "16px", fontWeight: "600", marginBottom: "4px" }}>{expr}</div>
      <div style={{ fontSize: "12px", color: "#6b7280" }}>
        Value at current sliders: <b>{value.toFixed(2)} N</b>
      </div>
    </div>
  );
}

// =============== Panel 2: Curved Surface (tanθ = μ) =================
function CurvedPanel() {
  const [mu, setMu] = useState(0.4);

  const thetaMax = Math.atan(mu) * (180 / Math.PI); // degrees

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Card title="Controls">
          <SimpleSlider label="μ (coefficient of friction)" value={mu} min={0} max={1} step={0.01} onChange={setMu} />
        </Card>
        <Card title="Key Relation">
          <div style={{ fontSize: "14px", color: "#111827" }}>
            At maximum reachable height on a rough curved surface (e.g., inside a cylinder), the contact angle satisfies:
            <div style={{ marginTop: "8px", fontSize: "18px", fontWeight: "600" }}>
              tanθ<sub>max</sub> = μ
            </div>
            <div style={{ marginTop: "8px", fontSize: "14px" }}>
              So, θ<sub>max</sub> = arctan(μ) = <b>{thetaMax.toFixed(2)}°</b>
            </div>
          </div>
        </Card>
        <Card title="Quick Use-Cases">
          <ul style={{ listStyleType: "disc", paddingLeft: "20px", fontSize: "14px", color: "#374151", display: "flex", flexDirection: "column", gap: "8px" }}>
            <li>Bead or block sliding up a rough circular arc: stop height occurs where tanθ = μ.</li>
            <li>
              If μ increases, θ<sub>max</sub> increases — you can climb higher before slipping.
            </li>
          </ul>
        </Card>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Card title="Curved Surface Visualization">
          <CurvedViz mu={mu} thetaMax={thetaMax} />
        </Card>
      </div>
    </div>
  );
}

function CurvedViz({ mu, thetaMax }: { mu: number; thetaMax: number }) {
  const w = 520;
  const h = 320;
  const cx = w / 2;
  const cy = h - 30;
  const R = 120;
  const th = (thetaMax * Math.PI) / 180;

  const xOn = cx + R * Math.sin(th);
  const yOn = cy - R * Math.cos(th);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: "auto", borderRadius: "12px", border: "1px solid #e5e7eb", background: "#fff" }}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#eef2ff" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={w} height={h} fill="url(#sky)" />

      {/* Circle */}
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#0f172a" strokeWidth={3} />
      {/* Max angle marker */}
      <line x1={cx} y1={cy} x2={xOn} y2={yOn} stroke="#2563eb" strokeWidth={3} />
      <circle cx={xOn} cy={yOn} r={8} fill="#2563eb" />

      <text x={cx + 8} y={cy - 8} fontSize={12} fill="#111">
        θ<sub>max</sub>
      </text>
      <text x={20} y={24} fontSize={12} fill="#111">
        tanθ<sub>max</sub> = μ → θ<sub>max</sub> = arctan(μ) = {thetaMax.toFixed(2)}°
      </text>
      <text x={20} y={44} fontSize={12} fill="#6b7280">
        (Increase μ to see the point climb higher)
      </text>
    </svg>
  );
}

// =============== Panel 3: Block on Wall =================
function WallPanel() {
  const [m, setM] = useState(5);
  const [mu, setMu] = useState(0.3);
  const [g, setG] = useState(9.8);
  const [P, setP] = useState(50); // horizontal push into wall

  const mg = m * g;
  const N = P; // pushing block into wall → normal equals P
  const fmax = mu * N;
  const holds = mg <= fmax + 1e-9;
  const Pmin = mg / (mu || 1e-9);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Card title="Controls">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", alignItems: "end" }}>
            <SimpleSlider label="Mass m (kg)" value={m} min={0.5} max={50} step={0.5} onChange={setM} />
            <SimpleSlider label="μ" value={mu} min={0} max={1} step={0.01} onChange={setMu} />
            <SimpleSlider label="g (m/s²)" value={g} min={9.0} max={10.0} step={0.01} onChange={setG} />
            <SimpleSlider label="Push P (N)" value={P} min={0} max={300} step={0.5} onChange={setP} />
          </div>
        </Card>
        <Card title="Key Quantities & Result">
          <NumberRow label="Weight mg" value={mg} unit="N" />
          <NumberRow label="Normal N (= P)" value={N} unit="N" />
          <NumberRow label="Limiting friction μN" value={fmax} unit="N" />
          <BadgeBar status={holds ? "Held: friction balances weight (static)" : "Slides Down: P is insufficient"} />
          <div style={{ fontSize: "12px", color: "#374151", marginTop: "8px" }}>
            Minimum push to hold at rest: <b>P<sub>min</sub> = mg / μ = {Pmin.toFixed(2)} N</b>
          </div>
        </Card>
        <Card title="Exam Pattern Cue">
          <ul style={{ listStyleType: "disc", paddingLeft: "20px", fontSize: "14px", color: "#374151", display: "flex", flexDirection: "column", gap: "8px" }}>
            <li>
              "Block pressed against a rough wall. Find minimum horizontal force to prevent slipping." — use <b>P = mg/μ</b>.
            </li>
            <li>If P &lt; mg/μ, the block slides down and friction is at its limit (upward) with magnitude μP.</li>
          </ul>
        </Card>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <Card title="Wall Visualization">
          <WallViz holds={holds} />
        </Card>
      </div>
    </div>
  );
}

function WallViz({ holds }: { holds: boolean }) {
  const w = 520;
  const h = 300;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: "auto", borderRadius: "12px", border: "1px solid #e5e7eb", background: "#fff" }}>
      <rect x={0} y={0} width={w} height={h} fill="#fff" />
      {/* Wall */}
      <rect x={60} y={20} width={14} height={h - 40} fill="#0f172a" />
      {/* Block */}
      <rect x={74} y={h / 2 - 40} width={80} height={80} fill="#fff" stroke="#0f172a" strokeWidth={2} />
      {/* Weight arrow */}
      <ArrowSimple x={114} y={h / 2} dx={0} dy={60} label="mg" />
      {/* Friction arrow (up) */}
      <ArrowSimple x={154} y={h / 2 + 10} dx={0} dy={-40} label="f" color="#10b981" />
      {/* Normal arrow (left) */}
      <ArrowSimple x={74} y={h / 2} dx={-40} dy={0} label="N=P" color="#3b82f6" />

      <text x={w - 220} y={32} fontSize={12} fill="#111">
        {holds ? "Static: friction holds the block" : "Sliding: friction at limit, block descends"}
      </text>
    </svg>
  );
}

function ArrowSimple({ x, y, dx, dy, label, color = "#ef4444" }: { x: number; y: number; dx: number; dy: number; label: string; color?: string }) {
  const L = Math.hypot(dx, dy) || 1;
  const tx = x + dx;
  const ty = y + dy;
  const hx = tx - (dx / L) * 10;
  const hy = ty - (dy / L) * 10;
  return (
    <g>
      <line x1={x} y1={y} x2={tx} y2={ty} stroke={color} strokeWidth={3} />
      <polygon points={`${tx},${ty} ${hx - dy * 0.2},${hy + dx * 0.2} ${hx + dy * 0.2},${hy - dx * 0.2}`} fill={color} />
      <text x={(x + tx) / 2} y={(y + ty) / 2 - 6} fontSize={10} textAnchor="middle" fill="#111">
        {label}
      </text>
    </g>
  );
}

// ========= Small UI atoms =========
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ borderRadius: "16px", border: "1px solid #e5e7eb", padding: "16px 20px", background: "#fff", boxShadow: "0 1px 0 rgba(16,24,40,.02)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
        <h3 style={{ fontSize: "18px", fontWeight: "600" }}>{title}</h3>
      </div>
      {children}
    </div>
  );
}

function SimpleSlider({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <label style={{ fontSize: "12px", fontWeight: "600", color: "#6b7280", marginBottom: "4px" }}>
        {label}: <span style={{ fontFamily: "monospace" }}>{value.toFixed(2)}</span>
      </label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ width: "100%" }}
      />
    </div>
  );
}

function DirRadio({ id, label, checked, onChange }: { id: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: "8px", cursor: "pointer", userSelect: "none" }}>
      <input type="radio" name="dir" checked={checked} onChange={onChange} />
      <span style={{ fontSize: "14px" }}>{label}</span>
    </label>
  );
}

function NumberRow({ label, value, unit }: { label: string; value: number; unit?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "14px", marginBottom: "8px" }}>
      <span style={{ color: "#6b7280" }}>{label}</span>
      <span style={{ fontFamily: "monospace", fontWeight: "600" }}>
        {value.toFixed(2)}
        {unit ? ` ${unit}` : ""}
      </span>
    </div>
  );
}

function BadgeBar({ status }: { status: string }) {
  const isBad = status.startsWith("Just");
  const isSlides = status.includes("Slides");
  let color = "#22c55e";
  let bgColor = "#d1fae5";
  let textColor = "#065f46";
  
  if (isBad) {
    bgColor = "#fef3c7";
    textColor = "#92400e";
  } else if (isSlides) {
    bgColor = "#fee2e2";
    textColor = "#991b1b";
  }

  return (
    <div style={{ marginTop: "8px", display: "inline-flex", alignItems: "center", padding: "6px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "600", background: bgColor, color: textColor }}>
      {status}
    </div>
  );
}
