'use client';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { SimulationList } from '../../../../src/simulations';

export default function SimulationPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const sim = SimulationList.find(s => s.id === id);
  
  if (!sim) return <div className="card">Simulation not found.</div>;
  
  const Comp = sim.component;
  
  return (
    <div style={{ minHeight: '100vh', paddingBottom: '32px' }}>
      {/* Navigation Bar */}
      <nav style={{ 
        display: 'flex', 
        gap: '12px', 
        padding: '16px 32px', 
        borderBottom: '1px solid #e5e7eb',
        marginBottom: '24px',
        background: '#f9fafb'
      }}>
        <Link href="/" style={{
          padding: '8px 16px',
          borderRadius: '8px',
          background: '#fff',
          border: '1px solid #d1d5db',
          cursor: 'pointer',
          textDecoration: 'none',
          color: '#111827',
          fontSize: '14px',
          fontWeight: '500',
          transition: 'all 0.2s'
        }} 
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#f3f4f6';
            e.currentTarget.style.borderColor = '#9ca3af';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#fff';
            e.currentTarget.style.borderColor = '#d1d5db';
          }}
        >
          ← Back to Menu
        </Link>
        
        <button 
          onClick={() => window.location.reload()}
          style={{
            padding: '8px 16px',
            borderRadius: '8px',
            background: '#fff',
            border: '1px solid #d1d5db',
            cursor: 'pointer',
            color: '#111827',
            fontSize: '14px',
            fontWeight: '500',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#f3f4f6';
            e.currentTarget.style.borderColor = '#9ca3af';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#fff';
            e.currentTarget.style.borderColor = '#d1d5db';
          }}
        >
          ↻ Reset to Default
        </button>
      </nav>

      {/* Simulation Component */}
      <Comp />
    </div>
  );
}
