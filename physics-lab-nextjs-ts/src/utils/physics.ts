export const degToRad = (d: number) => (d * Math.PI) / 180;
export const radToDeg = (r: number) => (r * 180) / Math.PI;

export function frictionThresholds(m: number, g: number, thetaDeg: number, mu: number) {
  const th = degToRad(thetaDeg);
  const mg = m * g;
  const mgsin = mg * Math.sin(th);
  const mgcos = mg * Math.cos(th);
  const fmax = mu * mgcos;
  return {
    F_just_up: mgsin + fmax,
    F_just_down: mgsin - fmax,
    mgsin, mgcos, fmax
  };
}
