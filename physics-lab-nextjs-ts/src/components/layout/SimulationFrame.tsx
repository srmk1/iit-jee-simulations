'use client';
import React from 'react';

export default function SimulationFrame({
  controls,
  visualization,
  footer
}: {
  controls: React.ReactNode;
  visualization: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="grid grid-2">
      <div className="card">{controls}</div>
      <div className="card">{visualization}</div>
      {footer && <div className="card">{footer}</div>}
    </div>
  );
}
