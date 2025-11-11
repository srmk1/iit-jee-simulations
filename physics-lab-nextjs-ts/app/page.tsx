'use client';
import Link from 'next/link';
import { SimulationList } from '../src/simulations';

export default function Home() {
  return (
    <div className="grid">
      <div className="card">
        <h2 className="hdr" style={{ fontSize: 22 }}>Simulations</h2>
        <div className="sp" />
        
        <div style={{ marginBottom: 24 }}>
          <h3 className="hdr" style={{ fontSize: 18, marginBottom: 12 }}>Laws of Motion</h3>
          <ul>
            {SimulationList.map(sim => (
              <li key={sim.id} style={{ marginBottom: 12 }}>
                <Link className="btn subtle" href={`/simulations/laws-of-motion/${sim.id}`}>{sim.title}</Link>
                <span className="small" style={{ marginLeft: 8 }}>({sim.category})</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
