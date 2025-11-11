'use client';
import React, { useEffect, useRef, useState } from 'react';
import SimulationFrame from '../../../components/layout/SimulationFrame';
import Slider from '../../../components/ui/Slider';
import { degToRad } from '../../../utils/physics';

export default function ProjectileCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [v0, setV0] = useState(20);
  const [theta, setTheta] = useState(45);
  const [g, setG] = useState(9.8);
  const [running, setRunning] = useState(false);
  const [t, setT] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf = 0;
    const W = canvas.width, H = canvas.height;

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0,0,W,H);
      // axes
      ctx.strokeStyle = '#e5e7eb';
      ctx.beginPath();
      ctx.moveTo(20, H-20); ctx.lineTo(W-20, H-20);
      ctx.moveTo(20, H-20); ctx.lineTo(20, 20);
      ctx.stroke();

      // compute position
      const th = degToRad(theta);
      const x = v0 * Math.cos(th) * t;
      const y = v0 * Math.sin(th) * t - 0.5 * g * t * t;

      // scale for display (1m -> 6px)
      const S = 6;
      const X = 20 + x * S;
      const Y = (H - 20) - y * S;

      // path
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.arc(X, Y, 6, 0, Math.PI*2);
      ctx.fill();

      if (running) {
        const dt = 1/60;
        const tNext = t + dt;
        // stop when projectile hits ground (y<=0)
        if ((v0 * Math.sin(th) * tNext - 0.5 * g * tNext * tNext) >= 0) {
          setT(tNext);
          raf = requestAnimationFrame(draw);
        } else {
          setRunning(false);
        }
      }
    }
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [t, running, v0, theta, g]);

  const controls = (
    <div>
      <div className="grid">
        <Slider label="v0 (m/s)" value={v0} min={5} max={60} step={1} onChange={setV0} />
        <Slider label="θ (deg)" value={theta} min={5} max={85} step={1} onChange={setTheta} />
        <Slider label="g (m/s²)" value={g} min={9.0} max={10.0} step={0.01} onChange={setG} />
      </div>
      <div className="sp" />
      <div className="flex">
        <button className="btn" onClick={() => { setT(0); setRunning(true); }}>Play</button>
        <button className="btn subtle" onClick={() => setRunning(false)}>Pause</button>
        <button className="btn subtle" onClick={() => { setT(0); }}>Reset</button>
      </div>
      <div className="sp" />
      <div className="row"><span className="small">Time</span><span className="mono">{t.toFixed(2)} s</span></div>
    </div>
  );

  const visualization = (
    <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
      <canvas ref={canvasRef} width={560} height={320} style={{ width: '100%', maxWidth: 560, border: '1px solid #e5e7eb', borderRadius: 12 }} />
    </div>
  );

  const footer = (
    <div>
      <div className="small">
        Equations: x = v₀ cosθ · t, y = v₀ sinθ · t − ½ g t². Stops when y ≤ 0.
      </div>
    </div>
  );

  return <SimulationFrame controls={controls} visualization={visualization} footer={footer} />;
}
