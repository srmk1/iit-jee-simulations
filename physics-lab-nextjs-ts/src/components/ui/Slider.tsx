'use client';
import React from 'react';

type Props = {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
};

export default function Slider({ label, value, min, max, step = 0.1, onChange }: Props) {
  return (
    <div>
      <div className="label">{label}: <span className="mono">{value.toFixed(2)}</span></div>
      <input className="range" type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))} />
    </div>
  );
}
